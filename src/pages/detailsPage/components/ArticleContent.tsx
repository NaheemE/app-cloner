import React from 'react';
import { View, Text } from 'react-native';
import VisualComponent from '@src/components/visualComponent';
import { serializeToReact } from '../serializeToReact';
import CustomHTMLViewRenderer from '../HtmlRenderer';
import { useStyles } from '../useStyles';

interface ArticleContentProps {
  article: any;
  quotes: any;
  contentV2: any;
  isDarkMode: boolean;
  articleText: string;
}

export const ArticleContent = ({
  article,
  quotes,
  contentV2,
  isDarkMode,
  articleText,
}: ArticleContentProps) => {
  const styles = useStyles();

  return (
    <>
      {article?.hasGraph &&
        article?.graphPosition === 'top' &&
        article?.graphData?.data &&
        article?.graphData?.data?.length > 0 && (
          <VisualComponent
            data={article?.graphData?.data}
            mode={article?.graphMode}
            title={article?.chartTitle ?? ''}
            tableHeaders={[
              article?.col1Header || '#',
              article?.col2Header || 'Label',
              article?.col3Header || 'Value',
            ]}
          />
        )}

      <View style={styles.contentContainer}>
        {article?.contentV2 || quotes?.contentV2 ? (
          serializeToReact(contentV2 ? contentV2 : quotes?.contentV2, false, isDarkMode)
        ) : article?.content ? (
          <CustomHTMLViewRenderer htmlContent={article?.content} isDarkMode={isDarkMode} />
        ) : null}
        <Text> {quotes && articleText}</Text>
      </View>

      {article?.hasGraph &&
        article?.graphPosition === 'bottom' &&
        article?.graphData?.data &&
        article?.graphData?.data?.length > 0 && (
          <VisualComponent
            data={article?.graphData?.data}
            mode={article?.graphMode}
            title={article?.chartTitle ?? ''}
            tableHeaders={[
              article?.col1Header || '#',
              article?.col2Header || 'Label',
              article?.col3Header || 'Value',
            ]}
          />
        )}
    </>
  );
};
