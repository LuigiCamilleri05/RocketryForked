import { defineType, defineField } from "sanity";

export const about = defineType({
  name: "about",
  title: "About Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
    }),
    defineField({
      name: "sectionContent",
      title: "First Section Content",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "section2Title",
      title: "Second Section Title",
      type: "string",
    }),
    defineField({
      name: "section2Content",
      title: "Second Section Content",
      type: "array",
      of: [{ type: "block" }],
    }),
  ],
  preview: {
    select: { title: "title" },
  },
});
