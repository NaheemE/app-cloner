import { Text, View } from 'react-native';
import { vs, s } from '@src/utils/scale';
import { FONT_FAMILY } from '@src/constants';
import { isIOS } from '@src/utils';

export const parseStyleString = (styleString?: string, isDarkMode?: boolean) => {
  if (!styleString) {
    return {};
  }
  return styleString
    .split(';')
    .filter((style) => style.trim())
    .reduce((acc: { [key: string]: string | number }, current) => {
      const [property, value] = current.split(':').map((str) => str.trim());
      if (!property || !value) {
        return acc;
      }

      const camelProperty = property.replace(/-([a-z])/g, (_, char) => char.toUpperCase());

      if (camelProperty === 'backgroundColor' && isDarkMode) {
        const lowerValue = value.toLowerCase();
        if (
          lowerValue === '#ffffff' ||
          lowerValue === '#fff' ||
          lowerValue === 'white' ||
          lowerValue === 'transparent'
        ) {
          return acc;
        }
      }

      if (camelProperty === 'color' && isDarkMode) {
        const lowerValue = value.toLowerCase();
        if (lowerValue === '#000000' || lowerValue === '#000' || lowerValue === 'black') {
          return acc;
        }
      }

      if (camelProperty === 'fontFamily') {
        const font = value.split(',')[0].replace(/['"]/g, '').trim();

        // Android/RN doesn't support generic web fonts automatically.
        // We map them to the closest available React Native OS system fonts.
        const fontLower = font.toLowerCase();
        let mappedFont = font;

        if (
          ['arial', 'helvetica', 'tahoma', 'verdana', 'trebuchet ms', 'sans-serif'].includes(
            fontLower,
          )
        ) {
          mappedFont = isIOS ? 'Helvetica' : 'sans-serif';
        } else if (['georgia', 'times new roman', 'times', 'serif'].includes(fontLower)) {
          mappedFont = isIOS ? 'Times New Roman' : 'serif';
        } else if (['courier', 'courier new', 'monospace'].includes(fontLower)) {
          mappedFont = isIOS ? 'Courier' : 'monospace';
        }

        acc[camelProperty] = mappedFont;
      } else if (value.endsWith('px')) {
        const numValue = parseInt(value.replace('px', ''), 10);
        acc[camelProperty] = camelProperty === 'fontSize' ? vs(numValue) : numValue;
      } else if (value.endsWith('em')) {
        if (camelProperty !== 'fontSize') {
          acc[camelProperty] = parseInt(value.replace('em', ''), 10);
        }
      } else {
        acc[camelProperty] = value;
      }
      return acc;
    }, {});
};

export const formatText = (textContent: string, format?: number, styles?: any) => {
  if (!format) {
    return <>{textContent}</>;
  }

  let result: React.ReactNode = <>{textContent}</>;
  if (format & 1) {
    result = (
      <Text
        style={{
          ...styles.bold,
          fontFamily: format === 3 ? FONT_FAMILY.INTER_BOLD : FONT_FAMILY.INTER_BOLD,
        }}
      >
        {result}
      </Text>
    );
  }
  if (format & 2) {
    result = <Text style={styles.italic}> {result} </Text>;
  }
  if (format & 4) {
    result = <Text style={styles.strikethrough}>{result}</Text>;
  }
  if (format & 8) {
    result = <Text style={styles.underline}>{result}</Text>;
  }
  if (format & 16) {
    result = <Text style={styles.code}>{result}</Text>;
  }
  //subscript
  if (format & 32) {
    result = (
      <Text
        style={{
          fontSize: vs(10),
          verticalAlign: 'bottom',
          fontFamily: FONT_FAMILY.INTER_REGULAR,
        }}
      >
        {result}
      </Text>
    );
  }
  //superscript
  if (format & 64) {
    result = (
      <View style={{ paddingBottom: s(5) }}>
        <Text style={{ fontSize: vs(10), fontFamily: FONT_FAMILY.INTER_REGULAR }}>{result}</Text>
      </View>
    );
  }

  return result;
};

export const cleanText = (text: string) => {
  if (typeof text !== 'string') return text;

  // Avoid URLs
  if (/^https?:\/\//.test(text)) return text;

  // Temporarily protect score-like patterns (e.g. 120/5)
  const protectedScores: string[] = [];
  text = text.replace(/(\d+)\/(\d+)/g, (match) => {
    const placeholder = `__SCORE_${protectedScores.length}__`;
    protectedScores.push(match);
    return placeholder;
  });

  // Clean up unwanted characters
  text = text
    .replace(/\\"/g, '"') // Replace \" with "
    .replace(/\\u[0-9A-Fa-f]{4}/g, '') // Remove unicode escape
    .replace(/[\u2028\u2029]/g, ' ') // Remove line separators
    .replace(/\u00A0|\xA0/g, ' ') // Non-breaking spaces
    .replace(/–+/g, '-') // En dash to hyphen
    .replace(/[\r\n]+/g, ' ') // Line breaks to space
    .replace(/\s{2,}/g, ' ') // Multiple spaces to single
    .replace(/\s+([.,!?""])/g, '$1'); // Remove space before punctuation

  // Restore score patterns
  protectedScores.forEach((score, index) => {
    text = text.replace(`__SCORE_${index}__`, score);
  });

  return text;
};
