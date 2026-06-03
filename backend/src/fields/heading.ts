import { Field } from 'payload'

/**
 * Reusable heading field group.
 * Produces data like: { text: 'Hello', level: 'h2', icon: '⚡' }
 *
 * @param overrides - override any property of the group field (e.g. label, required on text)
 */
export const headingField = (overrides?: {
  name?: string
  label?: string
  textRequired?: boolean
}): Field => ({
  name: overrides?.name || 'heading',
  type: 'group',
  label: overrides?.label || 'Heading',
  fields: [
    {
      name: 'text',
      type: 'text',
      required: overrides?.textRequired ?? false,
      label: 'Title Text',
    },
    {
      name: 'level',
      type: 'select',
      label: 'Heading Level',
      defaultValue: 'h2',
      options: [
        { label: 'H1 — Page title (largest)', value: 'h1' },
        { label: 'H2 — Section title', value: 'h2' },
        { label: 'H3 — Subsection', value: 'h3' },
        { label: 'H4 — Small heading', value: 'h4' },
        { label: 'H5', value: 'h5' },
        { label: 'H6', value: 'h6' },
      ],
    },
    {
      name: 'icon',
      type: 'text',
      label: 'Icon (emoji or text)',
      admin: {
        description: 'Optional. e.g. ⚡ 🎨 🚀 or leave empty',
      },
    },
  ],
})
