export const cleanText = (text: string): string => {
  if (!text) {
    return '';
  }
  return (
    text
      // .replace(/[\u200B\u200C\uFEFF]/g, '')
      .replace(/[\u200B\uFEFF]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
  );
};
