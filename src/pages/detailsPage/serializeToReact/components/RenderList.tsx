import { View, Text } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { ListNodeType } from '../utils/types';
import { useTheme } from '@react-navigation/native';
import { CustomTheme, vs } from '@src/utils';

interface RenderListProps {
  node: ListNodeType;
  isDarkMode: boolean;
  styles: any;
  renderNode: (params: any) => React.ReactNode;
}

export const RenderList = ({ node, isDarkMode, styles, renderNode }: RenderListProps) => {
  if (!node || !node.children) {
    return null;
  }

  const { colors } = useTheme() as CustomTheme;

  const listContent = node.children.map((child: any, index: number) => (
    <View key={index} style={styles.listItem1}>
      {node.listType === 'bullet' ? (
        <Text style={styles.bullet}>•</Text>
      ) : node.listType === 'check' ? (
        <View
          style={[
            styles.checkbox,
            {
              backgroundColor: child?.checked
                ? isDarkMode
                  ? '#6C8EBF'
                  : '#1976D2'
                : colors.background,
              borderColor: child?.checked ? (isDarkMode ? '#6C8EBF' : '#1976D2') : colors.border,
            },
          ]}
        >
          <MaterialIcons
            name="check"
            size={vs(16)}
            color={colors.background}
          />
        </View>
      ) : (
        <Text style={styles.listNumber}>{index + 1}.</Text>
      )}
      {renderNode({ node: child, isDarkMode })}
    </View>
  ));

  return (
    <View
      style={[styles.listContainer, node.listType === 'ordered' && styles.orderedListContainer]}
    >
      {listContent}
    </View>
  );
};
