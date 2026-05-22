import React from 'react';
import { View, Text, Image } from 'react-native';

interface RenderQuoteProps {
  children: React.ReactNode;
  isDarkMode: boolean;
  styles: any;
}

export const RenderQuote = ({ children, isDarkMode, styles }: RenderQuoteProps) => {
  return (
    <View
      style={{
        ...styles.blockquoteContainer,
        backgroundColor: isDarkMode ? '#665730' : '#FFF6DF',
      }}
    >
      <View style={styles.quoteInnerContainer}>
        <Image
          source={require('../../../../assets/imgs/quote.png')}
          style={styles.quoteIcon}
          resizeMode="contain"
        />
      </View>
      <Text style={styles.blockquoteText}>{children}</Text>
    </View>
  );
};
