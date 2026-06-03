import { Block } from 'payload'
import { headingField } from '../fields/heading'

export const ProductGridBlock: Block = {
  slug: 'productGrid',
  labels: {
    singular: 'Product Grid',
    plural: 'Product Grids',
  },
  fields: [
    headingField({ label: 'Section Heading' }),
    {
      name: 'source',
      type: 'select',
      required: true,
      defaultValue: 'all',
      options: [
        { label: 'All Products', value: 'all' },
        { label: 'Manual Selection', value: 'manual' },
      ],
      label: 'Product Source',
    },
    {
      name: 'selectedProducts',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      label: 'Select Products',
      admin: {
        condition: (_, siblingData) => siblingData?.source === 'manual',
      },
    },
    {
      name: 'limit',
      type: 'number',
      label: 'Max Products to Show',
      defaultValue: 6,
      min: 1,
      max: 48,
      admin: {
        condition: (_, siblingData) => siblingData?.source === 'all',
      },
    },
    {
      name: 'columnsDesktop',
      type: 'select',
      label: 'Columns — Desktop (≥1024px)',
      defaultValue: '3',
      options: [
        { label: '1 per row', value: '1' },
        { label: '2 per row', value: '2' },
        { label: '3 per row', value: '3' },
        { label: '4 per row', value: '4' },
        { label: '5 per row', value: '5' },
        { label: '6 per row', value: '6' },
      ],
    },
    {
      name: 'columnsTablet',
      type: 'select',
      label: 'Columns — Tablet (769–1023px)',
      defaultValue: '2',
      options: [
        { label: '1 per row', value: '1' },
        { label: '2 per row', value: '2' },
        { label: '3 per row', value: '3' },
        { label: '4 per row', value: '4' },
      ],
    },
    {
      name: 'columnsMobile',
      type: 'select',
      label: 'Columns — Mobile (<769px)',
      defaultValue: '1',
      options: [
        { label: '1 per row', value: '1' },
        { label: '2 per row', value: '2' },
      ],
    },
    {
      name: 'showPrice',
      type: 'checkbox',
      label: 'Show Price',
      defaultValue: true,
    },
    {
      name: 'showDescription',
      type: 'checkbox',
      label: 'Show Description',
      defaultValue: true,
    },
  ],
}
