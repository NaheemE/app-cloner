import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import RenderHtml, { HTMLElementModel, HTMLContentModel } from 'react-native-render-html';
import WebView from 'react-native-webview'; // Import WebView to render iframes
import { vs } from '@src/utils/scale';

// Custom renderer for iframe
const renderers = {
  iframe: ({ tnode, style, key }) => {
    const src = tnode.attributes.src;
    const height = parseInt(tnode.attributes.height, 10); // Extract height from attributes
    const width = parseInt(tnode.attributes.width, 10); // Extract width from attributes

    // Calculate aspect ratio dynamically
    const aspectRatio = width / height;

    return (
      <View
        key={key}
        style={{
          width: '100%',
          // height: height, // Use the height from attributes
          // aspectRatio: aspectRatio, // Set dynamic aspect ratio
        }}>
        <WebView
          key={key}
          source={{ uri: src }}
          style={[
            style,
            {
              width: '100%',
              height: '100%',
            },
          ]}
          allowsFullscreenVideo={true}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          containerStyle={{ marginVertical: vs(-30) }}
        />
      </View>
    );
  },
};

const HTMLRenderer = ({ htmlContent, isDarkMode }: any) => {
  const { width } = Dimensions.get('window');

  // Define a custom HTML element model for iframe
  const customHTMLElementModels = {
    iframe: HTMLElementModel.fromCustomModel({
      tagName: 'iframe',
      contentModel: HTMLContentModel.block,
      getUADerivedStyleFromAttributes: (attributes) => {
        const height = parseInt(attributes.height, 10); // Extract height from attributes
        const width = parseInt(attributes.width, 10); // Extract width from attributes
        const aspectRatio = width / height; // Calculate aspect ratio dynamically

        return {
          width: '100%', // Set width to 100% of the parent container
          height: height, // Use the height from attributes
          aspectRatio: aspectRatio, // Set dynamic aspect ratio
        };
      },
    }),
  };

  return (
    <>
      <RenderHtml
        contentWidth={width - vs(20)}
        source={{ html: htmlContent }}
        customHTMLElementModels={customHTMLElementModels}
        renderers={renderers}
        tagsStyles={{
          p: {
            fontSize: vs(19),
            marginBottom: vs(1),
            color: isDarkMode ? '#fff' : '#000',
            lineHeight: vs(25),
          },
          strong: { fontWeight: 'bold' },
          img: { marginVertical: vs(10) },
          div: { fontSize: vs(19), marginBottom: vs(10), color: 'black', lineHeight: vs(25) },
        }}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default HTMLRenderer;
