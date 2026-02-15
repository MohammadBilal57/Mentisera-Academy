import data from './placeholder-images.json';

type PlaceholderImage = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// The JSON file has a root key `placeholderImages`
// which contains the array of image data.
export const PlaceHolderImages: PlaceholderImage[] = data.placeholderImages;
