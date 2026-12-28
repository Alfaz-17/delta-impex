const { MongoClient } = require("mongodb");
require("dotenv").config({ path: ".env.local" });

async function seed() {
  const uri = process.env.MONGODB_URI || process.env.DB_URI;
  if (!uri) {
    throw new Error("Missing MONGODB_URI or DB_URI environment variable");
  }
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db("deltaimpex");
    const divisionsCol = db.collection("divisions");

    const divisions = [{ name: "Marine & Industrial", slug: "marine-industrial" }];

    for (const division of divisions) {
      await divisionsCol.updateOne(
        { slug: division.slug },
        { $set: division },
        { upsert: true }
      );
    }

    await divisionsCol.deleteMany({ slug: { $in: ["ro-solutions", "ro-water-treatment"] } });

    console.log("Divisions seeded successfully");
  } finally {
    await client.close();
  }
}

seed().catch(console.error);
