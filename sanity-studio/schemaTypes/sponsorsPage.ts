// sanity/sponsorsPage.ts
import { defineType, defineField } from "sanity";

export const sponsorsPage = defineType({
  name: "sponsorsPage",
  title: "Sponsors Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      initialValue: "Sponsors",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Intro Paragraph",
      type: "text",
      rows: 3,
      initialValue:
        "We are proud to be supported by our amazing sponsors who make UM Rocketry’s journey possible.",
    }),
    defineField({
      name: "sponsors",
      title: "Sponsors",
      type: "array",
      of: [
        {
          type: "object",
          title: "Sponsor",
          fields: [
            {
              name: "name",
              title: "Sponsor Name",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "logo",
              title: "Sponsor Logo",
              type: "image",
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
            },
            {
              name: "link",
              title: "Sponsor Link",
              type: "url",
            },
          ],
          preview: {
            select: { title: "name", media: "logo" },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "sponsors.0.logo",
    },
  },
});
