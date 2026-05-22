import React, { useState } from 'react';
import { View, Text, useWindowDimensions, Pressable } from 'react-native';
import { renderNode } from '@src/pages/detailsPage/serializeToReact';
import { vs } from '@src/utils/scale';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useStyles } from './useStyles';
import { useTheme } from '@react-navigation/native';
import { CustomTheme } from '@src/utils';
import { useAppSelector } from '@src/slice';

interface CollapsibleContainerProps {
  node: any;
}

export default function CollapsibleContainer({ node }: CollapsibleContainerProps) {
  const { width: WIDTH } = useWindowDimensions();
  const styles = useStyles();
  const [isOpen, setIsOpen] = useState(node?.open || false);
  const { colors } = useTheme() as CustomTheme;
  const { isDarkMode } = useAppSelector((state) => state.theme);

  const toggleCollapse = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <View style={{ marginVertical: vs(10), width: WIDTH - vs(30) }}>
      {node?.children?.map((child, index) => {
        if (child?.type !== 'collapsible-title' && child?.type !== 'collapsible-content') {
          return null;
        }

        const data = child.children?.map((child, index) => (
          <React.Fragment key={index}>
            {renderNode({ node: child, isDarkMode: isDarkMode })}
          </React.Fragment>
        ));

        return (
          <React.Fragment key={index}>
            {child.type === 'collapsible-title' && (
              <Pressable style={styles.titleContainer} onPress={toggleCollapse}>
                <Ionicons
                  name={isOpen ? 'chevron-down' : 'chevron-forward'}
                  size={20}
                  color={colors.text}
                />
                <Text style={styles.titleText}>{data}</Text>
              </Pressable>
            )}
            {child.type === 'collapsible-content' && isOpen && (
              <View style={styles.contentContainer}>{data}</View>
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
}
