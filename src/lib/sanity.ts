import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const sanityClient = createClient({
  projectId: 'af82nkpz',
  dataset: 'production',
  useCdn: true, // set to false if you want to ensure fresh data always
  apiVersion: '2024-07-10', // use current date (YYYY-MM-DD) to target the latest API version
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}
