import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'footer',
  title: 'Footer',
  type: 'document',
  fields: [
    defineField({
      name: 'description',
      title: 'Footer Description',
      type: 'text',
      initialValue: 'Global stockist and exporter of tested new, reconditioned, and used marine engines, diesel generator sets, and ship spare parts from Bhavnagar & Alang, India.',
    }),
    defineField({
      name: 'ownerName',
      title: 'Owner Name',
      type: 'string',
      initialValue: 'Anas Malek',
    }),
    defineField({
      name: 'addressLine1',
      title: 'Address Line 1',
      type: 'string',
      initialValue: 'Office-07, Madina Tenement',
    }),
    defineField({
      name: 'addressLine2',
      title: 'Address Line 2',
      type: 'string',
      initialValue: 'Jamnakund Chowk, Bhavnagar - 364001, Gujarat, India',
    }),
    defineField({
      name: 'copyrightText',
      title: 'Copyright Text',
      type: 'string',
      initialValue: 'Delta Impex. All rights reserved.',
    }),
    defineField({
      name: 'socialLinks',
      title: 'Social Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'platform', type: 'string', title: 'Platform (e.g. Facebook)' },
            { name: 'url', type: 'url', title: 'URL' },
          ],
        },
      ],
      initialValue: [
        { platform: 'WhatsApp', url: 'https://wa.me/918866114549' },
      ],
    }),
    defineField({
      name: 'quickLinks',
      title: 'Quick Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', type: 'string', title: 'Link Label' },
            { name: 'url', type: 'string', title: 'Link URL/Path' },
          ],
        },
      ],
      initialValue: [
        { label: 'Products', url: '/products' },
        { label: 'Services', url: '/services' },
        { label: 'About', url: '/about' },
        { label: 'Contact', url: '/contact' },
      ],
    }),
  ],
})
