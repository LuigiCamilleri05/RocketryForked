// sanity/partnersPage.ts
import { defineType, defineField } from "sanity";

export const partnersPage = defineType({
  name: "partnersPage",
  title: "Partners Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      initialValue: "Partners",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Intro Paragraph",
      type: "text",
      rows: 3,
      initialValue:
        "We are proud to be supported by our amazing partners who make UM Rocketry’s journey possible.",
    }),
    defineField({
      name: "partners",
      title: "Partners",
      type: "array",
      of: [
        {
          type: "object",
          title: "Partner",
          fields: [
            {
              name: "name",
              title: "Partner Name",
              type: "string",
              validation: (Rule) => Rule.required(),
            },
            {
              name: "logo",
              title: "Partner Logo",
              type: "image",
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
            },
            {
              name: "link",
              title: "Partner Link",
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
      media: "partners.0.logo",
    },
  },
});
