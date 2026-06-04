import type { CollectionConfig } from 'payload'
import { HeroBlock } from '../blocks/Hero'
import { FeaturesBlock } from '../blocks/Features'
import { TextBlock } from '../blocks/TextBlock'
import { ProductGridBlock } from '../blocks/ProductGrid'
import { HeadingBlock } from '../blocks/HeadingBlock'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Page Title',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: 'URL Slug',
      admin: {
        description: 'Example: "about" or "index" for the home page',
      },
    },
    {
      name: 'layout',
      type: 'blocks',
      blocks: [HeroBlock, FeaturesBlock, TextBlock, ProductGridBlock, HeadingBlock],
      label: 'Block Builder',
    },
  ],
}
