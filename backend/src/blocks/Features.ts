import { Block } from 'payload'
import { headingField } from '../fields/heading'

export const FeaturesBlock: Block = {
  slug: 'features',
  labels: {
    singular: 'Features',
    plural: 'Features',
  },
  fields: [
    headingField({ label: 'Section Heading' }),
    {
      name: 'items',
      type: 'array',
      label: 'Feature List',
      minRows: 1,
      maxRows: 6,
      fields: [
        {
          name: 'icon',
          type: 'text',
          label: 'Icon (emoji or FontAwesome class)',
          defaultValue: '✨',
        },
        {
          name: 'title',
          type: 'text',
          required: true,
          label: 'Card Title',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
        },
      ],
    },
  ],
}
