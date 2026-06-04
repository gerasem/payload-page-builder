import { Block } from 'payload'
import { headingField } from '../fields/heading'

export const HeadingBlock: Block = {
  slug: 'headingBlock',
  labels: {
    singular: 'Heading',
    plural: 'Headings',
  },
  fields: [
    headingField({ label: 'Heading Configuration', textRequired: true }),
    {
      name: 'alignment',
      type: 'select',
      defaultValue: 'left',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Center', value: 'center' },
        { label: 'Right', value: 'right' },
      ],
      label: 'Alignment',
    },
  ],
}
