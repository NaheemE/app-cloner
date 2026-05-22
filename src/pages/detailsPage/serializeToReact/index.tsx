/* eslint-disable no-bitwise */
import React from 'react';
import { Text, View, TouchableOpacity, Linking, Dimensions, TextStyle } from 'react-native';
import YouTube from 'react-native-youtube-iframe';
import { ScrollView } from 'react-native-gesture-handler';
import { vs } from '@src/utils/scale';
import CollapsibleContainer from '@src/components/collapsible';
import RelatedNews from '../relatedNews';
import PdfDownloader from '../pdfDownloader';
import LiveUpdateComponent from '../LiveUpdateComponent';
import { FONT_FAMILY } from '@src/constants';
import { LexContentType } from '@src/types/common';
import { inAppBrowser } from '@src/utils/inAppBrowser';
import { parseStyleString, formatText, cleanText } from './utils/textFormatting';
import { ListNodeType } from './utils/types';
import { RenderVideo } from './components/RenderVideo';
import { RenderList } from './components/RenderList';
import { RenderTable } from './components/RenderTable';
import { RenderImage, RenderInlineImage } from './components/RenderImage';
import { RenderQuote } from './components/RenderQuote';
import { useStyles } from './useStyles';
import { isIOS } from '@src/utils';

const { width } = Dimensions.get('window');

export const serializeToReact = (
  content: LexContentType,
  liveUpdates?: boolean,
  isDarkMode: boolean = false,
) => {
  return renderNode({
    node: content?.root,
    liveUpdates,
    isDarkMode,
  });
};

export const renderNode = ({
  node,
  fromLink,
  liveUpdates,
  extraStyle,
  isDarkMode,
  parentType,
}: any) => {
  const styles = useStyles(fromLink);

  if (!node) {
    return null;
  }

  const getTextAlignment = (format?: string): TextStyle => {
    switch (format) {
      case 'left':
        return { textAlign: 'left' };
      case 'center':
        return { textAlign: 'center' };
      case 'right':
        return { textAlign: 'right' };
      case 'justify':
        return { textAlign: 'justify' };
      default:
        return {};
    }
  };

  switch (node.type) {
    case 'root':
      return node.children?.map((child: any, index: number) => (
        <React.Fragment key={index}>{renderNode({ node: child, isDarkMode })}</React.Fragment>
      ));

    case 'paragraph': {
      const hasText = node.children.some(
        (child: any) => !('text' in child) || child.text.trim().length > 0,
      );

      if (!node.children || node.children.length === 0) {
        return (
          <View style={{ width: width - vs(50), height: vs(20) }}>
            <Text>{'\n'}</Text>
          </View>
        );
      }

      if (!hasText) {
        return null;
      }

      const inlineTypes = ['text', 'link', 'autolink', 'inline-image'];
      const elements: React.ReactNode[] = [];
      let currentInlineGroup: any[] = [];

      const flushInlineGroup = () => {
        if (currentInlineGroup.length > 0) {
          elements.push(
            <Text
              key={`inline-group-${elements.length}`}
              style={{ ...getTextAlignment(node?.format), lineHeight: isIOS ? vs(21) : undefined }}
            >
              {currentInlineGroup.map((child, index) => (
                <React.Fragment key={index}>
                  {renderNode({
                    node: child,
                    isDarkMode,
                    extraStyle,
                    parentType: child.type,
                  })}
                </React.Fragment>
              ))}
            </Text>
          );
          currentInlineGroup = [];
        }
      };

      node.children.forEach((child: any, index: number) => {
        if (inlineTypes.includes(child.type)) {
          currentInlineGroup.push(child);
        } else {
          flushInlineGroup();
          elements.push(
            <React.Fragment key={`block-${index}`}>
              {renderNode({
                node: child,
                isDarkMode,
                extraStyle,
                parentType: child.type,
              })}
            </React.Fragment>,
          );
        }
      });
      flushInlineGroup();

      return <React.Fragment>{elements}</React.Fragment>;
    }

    case 'text': {
      // if (node?.text?.trim().length === 0) {
      //   return;
      // }
      if (!node?.text) {
        return null;
      }
      const textStyles = parseStyleString(node?.style);
      const cleanedText = cleanText(node?.text);

      // if (cleanedText === ' ') {
      if (!cleanedText) {
        return null;
      }
      const formattedText = formatText(cleanedText || '', node?.format, styles);

      const filteredExtraStyle = Object.fromEntries(
        Object.entries(extraStyle || {}).filter(([key]) => !(key in textStyles)),
      );
      const finalStyle = { ...filteredExtraStyle, ...textStyles };

      return (
        <Text
          style={[
            !textStyles.hasOwnProperty('color') && {
              color: isDarkMode ? '#fff' : '#000',
              fontSize: vs(16),
            },
            fromLink && { color: '#3A5D9C' },
            styles.paragraph,
            finalStyle,
          ]}
        >
          {formattedText}
        </Text>
      );
    }

    case 'tab': {
      return <View />;
    }

    case 'heading': {
      const headingSizes = {
        h1: vs(28),
        h2: vs(26),
        h3: vs(24),
        h4: vs(22),
        h5: vs(20),
        h6: vs(18),
      };
      if (node.children?.length === 0) {
        return;
      }

      const headingContent = node.children?.map((child: any, index: number) => (
        <React.Fragment key={index}>
          {renderNode({
            node: child,
            fromLink: true,
            liveUpdates,
            extraStyle: {
              ...styles.heading,
              fontSize: headingSizes[node?.tag as keyof typeof headingSizes],
              color: child?.style?.color || isDarkMode ? '#fff' : '#36454F',
            },
            isDarkMode,
          })}
        </React.Fragment>
      ));

      return (
        <Text
          style={{
            ...styles.heading,
            fontSize: headingSizes[node?.tag as keyof typeof headingSizes],
          }}
        >
          {headingContent}
        </Text>
      );
    }

    case 'listitem': {
      const itemContent = node.children?.map((child: any, index: number) => (
        <React.Fragment key={index}>{renderNode({ node: child, isDarkMode })}</React.Fragment>
      ));
      return <Text style={styles.listItem}>{itemContent}</Text>;
    }

    case 'image': {
      return <RenderImage node={node} liveUpdates={liveUpdates} styles={styles} colors={{}} />;
    }

    case 'inline-image': {
      return <RenderInlineImage node={node} styles={styles} />;
    }

    case 'horizontalrule':
      return <View style={styles.hLine} />;

    case 'layout-container': {
      return (
        <ScrollView contentContainerStyle={{ flexDirection: 'row' }}>
          {node?.children?.map((child: any, index: number) => (
            <View
              key={index}
              style={{
                flexBasis: `${100 / node.templateColumns.split(' ').length}%`,
                maxWidth: `${100 / node.templateColumns.split(' ').length}%`,
              }}
            >
              {child.children?.map((subChild: any, subIndex: number) => (
                <React.Fragment key={subIndex}>
                  {renderNode({ node: subChild, isDarkMode })}
                </React.Fragment>
              ))}
            </View>
          ))}
        </ScrollView>
      );
    }

    case 'link': {
      const linkContent = node.children?.map((child: any, index: number) => (
        <React.Fragment key={index}>
          {renderNode({ node: child, fromLink: true, isDarkMode })}
        </React.Fragment>
      ));

      return (
        <Text style={{ ...styles.link }} onPress={() => Linking.openURL(node.url)}>
          {''} {linkContent}
        </Text>
      );
    }

    case 'autolink':
      const itemContent = node.children?.map((child: any, index: number) => (
        <React.Fragment key={index}>
          {renderNode({
            node: child,
            isDarkMode,
            extraStyle: {
              ...extraStyle,
              textDecorationLine: 'underline',
            },
          })}
        </React.Fragment>
      ));

      return (
        <Text
          style={{
            fontFamily: FONT_FAMILY.INTER_REGULAR,
          }}
          onPress={() => Linking.openURL(node?.url)}
        >
          {''} {itemContent} {''}
        </Text>
      );

    case 'linebreak': {
      return parentType === 'paragraph' ? <Text>{'\n'}</Text> : <Text>{'\n\n'}</Text>;
    }

    case 'youtube': {
      return (
        <View>
          <YouTube
            videoId={!node?.videoID.startsWith('PL') && node?.videoID}
            playList={node?.videoID.startsWith('PL') && node?.videoID}
            height={240}
            play={false}
            onChangeState={(event) => console.log(event)}
          />
        </View>
      );
    }

    case 'list': {
      return (
        <RenderList
          node={node as ListNodeType}
          isDarkMode={isDarkMode}
          styles={styles}
          renderNode={renderNode}
        />
      );
    }

    case 'video':
      return <RenderVideo src={node.src} />;

    case 'social-embed':
      const redirect = async () => {
        const url_path = node.url;
        try {
          inAppBrowser(url_path);
        } catch (error) {
          console.log(' in  app error ', error);
        }
      };
      return (
        <TouchableOpacity onPress={redirect} style={{}}>
          <View style={{}}>
            <Text style={{ ...styles.link, color: 'red' }}>{node.url}</Text>
          </View>
        </TouchableOpacity>
      );

    case 'table':
      return (
        <RenderTable node={node} isDarkMode={isDarkMode} styles={styles} renderNode={renderNode} />
      );

    case 'collapsible-container': {
      return <CollapsibleContainer node={node} />;
    }

    case 'quote':
      const blockquote = node.children?.map((child: any, index: number) => (
        <React.Fragment key={index}>{renderNode({ node: child, isDarkMode })}</React.Fragment>
      ));
      return (
        <RenderQuote isDarkMode={isDarkMode} styles={styles}>
          {blockquote}
        </RenderQuote>
      );

    case 'pdf-doc': {
      return <PdfDownloader node={node} />;
    }

    case 'related-news':
      return <RelatedNews ids={node?.newsIds} />;

    case 'live-update': {
      return <LiveUpdateComponent updates={node?.updates} liveUpdates={true} />;
    }

    default:
      return null;
  }
};
