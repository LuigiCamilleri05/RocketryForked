// sanity/execBoard.ts
import { defineType, defineField } from "sanity";

export const execBoard2 = defineType({
  name: "execBoard2",
  title: "Executive Board Page 2024/25",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "mainImage",
      title: "Main Page Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "description",
      title: "Intro Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "teamSectionTitle",
      title: "Team Section Title",
      type: "string",
      initialValue: "Executive Team",
    }),
    defineField({
      name: "teamSectionSubtitle",
      title: "Team Section Subtitle",
      type: "text",
      rows: 2,
      initialValue: "Meet the amazing people driving our team forward.",
    }),
    defineField({
      name: "leads",
      title: "Featured Leads",
      type: "array",
      of: [
        {
          type: "object",
          title: "Lead",
          fields: [
            { name: "dept", title: "Department", type: "string" },
            { name: "name", title: "Name", type: "string" },
            { name: "role", title: "Role", type: "string" },
            { name: "image", title: "Image", type: "image", options: { hotspot: true } },
          ],
          preview: {
            select: { title: "name", subtitle: "dept", media: "image" },
          },
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      media: "mainImage",
    },
  },
});
