
import { MicIcon } from 'lucide-react'
import { defineField, defineType } from 'sanity'

export default defineType({
  type: 'document',
  name: 'speaker',
  title: 'Speaker',
  icon: MicIcon,
  fields: [
    defineField({
      type: 'string',
      name: 'name',
      title: 'Name',
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'slug',
      name: 'slug',
      title: 'Slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'string',
      name: 'pronouns',
      title: 'Pronouns',
    }),
    defineField({
      type: 'string',
      name: 'headline',
      title: 'Headline',
      validation: (rule) => rule.max(180),
    }),
    defineField({
      type: 'string',
      name: 'affiliation',
      title: 'Affiliation',
    }),
    defineField({
      type: 'text',
      name: 'bio',
      title: 'Biography',
      rows: 6,
    }),
    defineField({
      type: 'image',
      name: 'photo',
      title: 'Photo',
      options: {
        hotspot: true,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'url',
      name: 'linkedin',
      title: 'LinkedIn',
      validation: (rule) =>
        rule.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      type: 'url',
      name: 'website',
      title: 'Website',
      validation: (rule) =>
        rule.uri({ scheme: ['http', 'https'] }),
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'headline',
      media: 'photo',
    },
  },
})
