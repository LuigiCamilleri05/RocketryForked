import { defineType, defineField } from "sanity";

export const tab = defineType({
  name: "tab",
  title: "Tab",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),
    defineField({
      name: "tabTitle",
      title: "tabTitle",
      type: "string",
    }),
    defineField({
      name: "favicon",
      title: "favicon",
      type: "image",
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: {
      title: "title",
    },
    prepare(selection) {
      return {
        title: selection.title || "Tab",
      };
    },
  },
});