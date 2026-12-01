
import { MusicIcon } from 'lucide-react'
import { defineField, defineType } from 'sanity'

export default defineType({
  type: 'document',
  name: 'performer',
  title: 'Performer',
  icon: MusicIcon,
  fields: [
    defineField({
      type: 'string',
      name: 'name',
      title: 'Name',
      validation: (rule) => rule.required(),
    }),
    defineField({
      type: 'text',
      name: 'description',
      title: 'Description',
    }),
    defineField({
      type: 'image',
      name: 'image',
      title: 'Image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      type: 'url',
      name: 'websiteUrl',
      title: 'Website URL',
    }),
    defineField({
      type: 'string',
      name: 'kind',
      title: 'Kind',
      options: {
        list: ['Dance', 'Music', 'Spoken Word', 'Other'],
        layout: 'radio',
      },
    }),
  ],
})
