import { MediaType } from '@src/types';

const sizes: (keyof NonNullable<MediaType['sizes']>)[] = ['md', 'ld', 'hd', 'sd'];

export const imageUriSelector = (uri: MediaType) => {
  sizes.forEach((size) => {
    const selectedUri = uri?.sizes?.[size]?.filename;
    if (selectedUri) return selectedUri;
  });
  return uri?.filename || uri?.url;
};

export const imageDimensionSelector = (uri: MediaType | undefined) => {
  for (const size of sizes) {
    const selected = uri?.sizes?.[size];

    if (selected?.filename) {
      return {
        width: selected.width,
        height: selected.height,
      };
    }
  }

  return {
    width: uri?.width ?? undefined,
    height: uri?.height ?? undefined,
  };
};
