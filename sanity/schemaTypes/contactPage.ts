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

    defineField({
      name: "formFields",
      title: "Form Fields",
      type: "array",
      of: [
        defineField({
          type: "object",
          name: "formField",
          title: "Form Field",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "name",
              title: "Field Name (HTML name attribute)",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "type",
              title: "Field Type",
              type: "string",
              options: {
                list: [
                  { title: "Text", value: "text" },
                  { title: "Email", value: "email" },
                  { title: "Textarea", value: "textarea" },
                ],
                layout: "dropdown",
              },
              initialValue: "text",
            }),
            defineField({
              name: "required",
              title: "Required Field",
              type: "boolean",
              initialValue: true,
            }),
            defineField({
              name: "placeholder",
              title: "Placeholder",
              type: "string",
            }),
          ],
          preview: {
            select: {
              title: "label",
              subtitle: "type",
            },
          },
        }),
      ],
    }),

    defineField({
      name: "buttonText",
      title: "Submit Button Text",
      type: "string",
      initialValue: "Send",
    }),
  ],

  preview: {
    select: { title: "title" },
  },
});
