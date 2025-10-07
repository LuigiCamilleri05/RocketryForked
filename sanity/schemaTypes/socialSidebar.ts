import { defineType, defineField } from "sanity";

export const socialSidebar = defineType({
  name: "socialSidebar",
  title: "Social Sidebar",
  type: "document",
  fields: [
    defineField({
      name: "links",
      title: "Social Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "href",
              title: "URL",
              type: "url",
              validation: (Rule) => Rule.uri({ scheme: ["http", "https"] }),
            }),
            defineField({
              name: "alt",
              title: "Alt Text",
              type: "string",
            }),
            defineField({
              name: "icon",
              title: "Icon Image",
              type: "image",
              options: { hotspot: true },
            }),
          ],
          preview: {
            select: {
              title: "alt",
              media: "icon",
              subtitle: "href",
            },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "links.0.alt",
      subtitle: "links.length",
    },
    prepare(selection) {
      return {
        title: "Social Sidebar",
        subtitle: `${selection.subtitle || 0} links`,
      };
    },
  },
});
