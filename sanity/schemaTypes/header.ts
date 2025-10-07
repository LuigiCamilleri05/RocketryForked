import { defineType, defineField } from "sanity";

export const header = defineType({
  name: "header",
  title: "Header",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Header Title",
      type: "string",
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "links",
      title: "Navigation Links",
      type: "array",
      of: [
        defineField({
          name: "link",
          type: "object",
          title: "Navigation Link",
          fields: [
            defineField({ name: "title", type: "string", title: "Link Title" }),
            defineField({ name: "url", type: "string", title: "Link URL" }),
            defineField({
              name: "dropdown",
              title: "Dropdown Items",
              type: "array",
              of: [
                defineField({
                  name: "dropdownItem",
                  type: "object",
                  title: "Dropdown Item",
                  fields: [
                    defineField({ name: "title", type: "string", title: "Dropdown Title" }),
                    defineField({ name: "url", type: "string", title: "Dropdown URL" }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
      logo: "logo",
    },
    prepare(selection) {
      return {
        title: selection.title || "Header",
        media: selection.logo,
      };
    },
  },
});
