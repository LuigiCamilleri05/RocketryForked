// sanity/execBoard.ts
import { defineType, defineField } from "sanity";

export const execBoard1 = defineType({
  name: "execBoard1",
  title: "Executive Board Page 2023/24",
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
      initialValue: "These were the amazing people who started it all.",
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
            { name: "name", title: "Name", type: "string" },
            { name: "role", title: "Role", type: "string" },
            { name: "image", title: "Image", type: "image", options: { hotspot: true } },
          ],
          preview: {
            select: { title: "name", media: "image" },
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
