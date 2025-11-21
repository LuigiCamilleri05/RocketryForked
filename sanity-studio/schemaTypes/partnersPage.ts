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

    // ⭐ YEAR GROUPS ARRAY
    defineField({
      name: "yearGroups",
      title: "Partner Year Groups",
      type: "array",
      of: [
        {
          type: "object",
          title: "Year Group",
          fields: [
            defineField({
              name: "year",
              title: "Year (e.g., 24/25)",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: "partners",
              title: "Partners for This Year",
              type: "array",
              of: [
                {
                  type: "object",
                  title: "Partner",
                  fields: [
                    defineField({
                      name: "name",
                      title: "Partner Name",
                      type: "string",
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: "logo",
                      title: "Partner Logo",
                      type: "image",
                      options: { hotspot: true },
                      validation: (Rule) => Rule.required(),
                    }),
                    defineField({
                      name: "link",
                      title: "Partner Link",
                      type: "url",
                    }),
                  ],
                  preview: {
                    select: { title: "name", media: "logo" },
                  },
                },
              ],
            }),
          ],
          preview: {
            select: { title: "year" },
          },
        },
      ],
    }),
  ],

  preview: {
    select: {
      title: "title",
      media: "yearGroups.0.partners.0.logo",
    },
  },
});
