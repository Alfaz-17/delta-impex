import { NextRequest, NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import Division from "@/lib/models/Division";
import Category from "@/lib/models/Category";
import Product from "@/lib/models/Product";
import mongoose from "mongoose";
import { STATIC_CATEGORIES } from "@/lib/categories";

export async function GET(_req: NextRequest) {
  try {
    await connectToDatabase();

    const stats = {
      divisionsFixed: 0,
      roRecordsRemoved: 0,
      productCategoriesMigrated: 0,
      errors: [] as string[],
    };

    // 1. Ensure Marine & Industrial division exists with correct slug
    await Division.findOneAndUpdate(
      { slug: "marine-industrial" },
      { name: "Marine & Industrial" },
      { upsert: true, new: true }
    );
    stats.divisionsFixed = 1;

    // 2. Remove legacy RO divisions and categories if present
    const roDivs = await Division.find({
      slug: { $in: ["ro-solutions", "ro-water-treatment"] },
    }).select("_id");
    const roDivIds = roDivs.map((d) => d._id);

    const [delCats, delDivs] = await Promise.all([
      Category.deleteMany({
        $or: [{ division: { $in: roDivIds } }, { slug: /ro-/i }],
      }),
      Division.deleteMany({
        slug: { $in: ["ro-solutions", "ro-water-treatment"] },
      }),
    ]);
    stats.roRecordsRemoved = (delCats.deletedCount || 0) + (delDivs.deletedCount || 0);

    // 3. Migrate Products where category is still an ObjectId
    const products = await Product.find({}).lean();

    for (const prod of products) {
      let needsUpdate = false;
      const updateData: any = {};

      if (mongoose.Types.ObjectId.isValid(prod.category as string)) {
        const oldCat = await Category.findById(prod.category);
        if (oldCat) {
          const staticMatch = STATIC_CATEGORIES.find(
            (sc) =>
              sc.name.toLowerCase() === oldCat.name.toLowerCase() ||
              oldCat.name.toLowerCase().includes(sc.name.toLowerCase())
          );

          updateData.category = staticMatch ? staticMatch.slug : "main-engine";
          needsUpdate = true;
        }
      }

      if (needsUpdate) {
        await Product.findByIdAndUpdate(prod._id, updateData);
        stats.productCategoriesMigrated++;
      }
    }

    return NextResponse.json({
      message: "Data migration and sync completed",
      stats,
    });
  } catch (error: any) {
    console.error("Migration Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
