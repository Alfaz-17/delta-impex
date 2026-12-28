import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Page Title',
      type: 'string',
      initialValue: 'Delta Impex - Engineering Excellence',
    }),
    
    // --- Hero Section ---
    defineField({
      name: 'heroHeading',
      title: 'Hero Heading',
      type: 'text',
      initialValue: 'Marine & \nIndustrial \nSuppliers',
    }),
    defineField({
      name: 'heroSubheading',
      title: 'Hero Subheading',
      type: 'string',
      initialValue: 'Technically competent supplier for engine parts and machinery.',
    }),
    defineField({
      name: 'heroImage',
      title: 'Hero Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'heroCategoryLabel',
      title: 'Hero Categories Label',
      type: 'string',
      initialValue: 'Our Products Categories',
    }),

    // --- Marine Section ---
    defineField({
      name: 'marineTitle',
      title: 'Marine Section Title',
      type: 'string',
      initialValue: 'Marine Engineering.',
    }),
    defineField({
      name: 'marineSubtitle',
      title: 'Marine Section Subtitle',
      type: 'string',
      initialValue: 'Featured Inventory.',
    }),

    // --- About Preview Section ---
    defineField({
      name: 'aboutLabel',
      title: 'About Label',
      type: 'string',
      initialValue: 'The Delta Impex Legacy',
    }),
    defineField({
      name: 'aboutTitle',
      title: 'About Title',
      type: 'string',
      initialValue: 'Marine Expertise.',
    }),
    defineField({
      name: 'aboutSubtitle',
      title: 'About Subtitle',
      type: 'string',
      initialValue: 'Industrial Reliability.',
    }),
    defineField({
      name: 'aboutDescription',
      title: 'About Description',
      type: 'text',
      initialValue: 'Internationally recognized as the most technically competent supplier from India for New, Recondition and Second-hand Engine Parts and Machinery.',
    }),
    defineField({
      name: 'aboutSecondaryText',
      title: 'About Secondary Text',
      type: 'text',
      initialValue: 'Based in Bhavnagar, Gujarat, we have been a cornerstone of the maritime supply chain, specializing in high-quality marine ship spares and critical machinery equipment since 2017.',
    }),
    defineField({
      name: 'aboutExperience',
      title: 'Experience Years',
      type: 'string',
      initialValue: '20',
    }),
    defineField({
      name: 'aboutExperienceLabel',
      title: 'Experience Label',
      type: 'string',
      initialValue: 'Years of Mastery',
    }),
    defineField({
      name: 'aboutImage',
      title: 'About Preview Image',
      type: 'image',
      options: { hotspot: true },
    }),

    // --- Brands Section ---
    defineField({
      name: 'brands',
      title: 'Brands',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', type: 'string' },
            { name: 'logo', type: 'image' },
          ],
        },
      ],
    }),

    // --- Workshop & Quality Assurance Section ---
    defineField({
      name: 'techLabel',
      title: 'Capabilities Section Label',
      type: 'string',
      initialValue: 'Workshop & Quality Assurance',
    }),
    defineField({
      name: 'techHeading',
      title: 'Capabilities Heading',
      type: 'text',
      initialValue: 'Overhauling &\nNDT Testing.',
    }),
    defineField({
      name: 'techDescription',
      title: 'Capabilities Description',
      type: 'text',
      initialValue: 'Every engine assembly and spare part sourced near the Alang Ship Recycling Yard undergoes systematic dismantling, cleaning, dimensional metrology, and Non-Destructive Testing (NDT).',
    }),
    defineField({
      name: 'techSecondaryDescription',
      title: 'Capabilities Secondary Description',
      type: 'text',
      initialValue: 'Our workshop capabilities cover cylinder head reconditioning, valve seat grinding, crankshaft crack detection, fuel pump & governor bench verification, and seaworthy export packing for vessels and power plants worldwide.',
    }),
    defineField({
      name: 'techBadgeLabel',
      title: 'Tech Badge Label',
      type: 'string',
      initialValue: 'Inspection Protocol',
    }),
    defineField({
      name: 'techBadgeTitle',
      title: 'Tech Badge Title',
      type: 'string',
      initialValue: 'NDT & BENCH VERIFIED',
    }),
    defineField({
      name: 'techItems',
      title: 'Capabilities Items',
      type: 'array',
      of: [{ type: 'string' }],
      initialValue: [
        "Main & Auxiliary Engines",
        "N.D. Testing & Calibration",
        "Crankshafts & Cylinder Heads",
        "Turbochargers & Purifiers",
        "Diesel Generator Sets",
        "150+ Ports Global Dispatch"
      ],
    }),

    // --- Product Section Shared Labels ---
    defineField({
      name: 'viewAllText',
      title: 'View All Button Text',
      type: 'string',
      initialValue: 'View Full Directory',
    }),
    defineField({
      name: 'technicalDetailsText',
      title: 'Technical Details Link Text',
      type: 'string',
      initialValue: 'Technical Details',
    }),
    defineField({
      name: 'emptyText',
      title: 'Empty State Text',
      type: 'string',
      initialValue: 'Establishing Catalog Sync...',
    }),

    // --- SEO Section ---
    defineField({
      name: 'seoTitle1',
      title: 'SEO Title 1',
      type: 'string',
      initialValue: 'Marine Engines, Generator Sets & Ship Spares',
    }),
    defineField({
      name: 'seoContent1',
      title: 'SEO Content 1',
      type: 'text',
      initialValue: 'Delta Impex is a leading supplier and exporter of new, reconditioned, and used marine propulsion engines, diesel generator sets, crankshafts, turbochargers, and ship machinery spare parts from Bhavnagar & Alang, India.',
    }),
  ],
})
