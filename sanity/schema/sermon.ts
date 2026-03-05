export const sermon = {
  name: 'sermon',
  title: 'Sermon',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string', validation: (r: any) => r.required() },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'title' }, validation: (r: any) => r.required() },
    { name: 'date', title: 'Date', type: 'date', validation: (r: any) => r.required() },
    { name: 'speaker', title: 'Speaker', type: 'string' },
    { name: 'series', title: 'Series', type: 'string' },
    { name: 'description', title: 'Description', type: 'text', rows: 3 },
    { name: 'youtubeUrl', title: 'YouTube URL', type: 'url' },
    { name: 'audioFile', title: 'Audio File', type: 'file', options: { accept: 'audio/*' } },
    { name: 'thumbnail', title: 'Thumbnail', type: 'image', options: { hotspot: true } },
    { name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } },
  ],
  orderings: [{ title: 'Date, Newest', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] }],
  preview: {
    select: { title: 'title', subtitle: 'date', media: 'thumbnail' },
  },
}
