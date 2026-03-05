export const announcement = {
  name: 'announcement',
  title: 'Announcement',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (r: any) => r.required() },
    { name: 'body', title: 'Body', type: 'text', rows: 4 },
    { name: 'date', title: 'Date', type: 'date' },
    { name: 'pinned', title: 'Pin to top?', type: 'boolean', initialValue: false },
  ],
  preview: {
    select: { title: 'title', subtitle: 'date' },
  },
}
