import { defineType, defineField } from "sanity";

export const tab = defineType({
  name: "tab",
  title: "Tab",
  type: "document",
    fields: [
    defineField({
      name: "title",
      title: "Header Title",
      type: "string",
        }),
      ],
    })