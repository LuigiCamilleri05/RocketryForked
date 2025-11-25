import { defineType, defineField } from "sanity";

export const contactPage = defineType({
  name: "contactPage",
  title: "Contact Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      initialValue: "Contact Us",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "introText",
      title: "Intro Text",
      type: "text",
      rows: 3,
      description: "Optional text displayed above the contact form",
    }),
  ],

  preview: {
    select: { title: "title" },
  },
});
