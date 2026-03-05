export const event = {
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (r: any) => r.required() },
    { name: 'date', title: 'Date', type: 'date', validation: (r: any) => r.required() },
    { name: 'time', title: 'Time', type: 'string' },
    { name: 'endTime', title: 'End Time', type: 'string' },
    { name: 'location', title: 'Location', type: 'string' },
    { name: 'description', title: 'Description', type: 'text', rows: 3 },
    { name: 'image', title: 'Image', type: 'image', options: { hotspot: true } },
    { name: 'isRecurring', title: 'Is Recurring?', type: 'boolean', initialValue: false },
  ],
  preview: {
    select: { title: 'title', subtitle: 'date' },
  },
}
