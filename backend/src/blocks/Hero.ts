import { Block } from 'payload'
import { headingField } from '../fields/heading'

export const HeroBlock: Block = {
  slug: 'hero',
  labels: {
    singular: 'Hero',
    plural: 'Heroes',
  },
  fields: [
    headingField({ label: 'Hero Title', textRequired: true }),
    {
      name: 'subtitle',
      type: 'text',
      label: 'Subtitle',
    },
    {
      name: 'color',
      type: 'select',
      defaultValue: 'primary',
      options: [
        { label: 'Primary (Turquoise)', value: 'primary' },
        { label: 'Link (Blue)', value: 'link' },
        { label: 'Info (Cyan)', value: 'info' },
        { label: 'Success (Green)', value: 'success' },
        { label: 'Warning (Yellow)', value: 'warning' },
        { label: 'Danger (Red)', value: 'danger' },
        { label: 'Dark', value: 'dark' },
        { label: 'Light', value: 'light' },
      ],
      label: 'Background Color (Bulma)',
    },
    {
      name: 'size',
      type: 'select',
      defaultValue: 'medium',
      options: [
        { label: 'Small', value: 'small' },
        { label: 'Medium', value: 'medium' },
        { label: 'Large', value: 'large' },
        { label: 'Full Height', value: 'fullheight' },
      ],
      label: 'Size',
    },
  ],
}
