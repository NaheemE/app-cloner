import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { TableNodeType, TableRowNodeType, TableCellNodeType } from '../utils/types';
import { FONT_FAMILY } from '@src/constants';

interface RenderTableProps {
  node: TableNodeType;
  isDarkMode: boolean;
  styles: any;
  renderNode: (params: any) => React.ReactNode;
}

export const RenderTable = ({ node, isDarkMode, styles, renderNode }: RenderTableProps) => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator style={styles.scrollContainer}>
      <View style={styles.table}>
        {node?.children?.map((row, rowIndex) => {
          const rowData = row as TableRowNodeType;

          return (
            <View
              key={rowIndex}
              style={[
                styles.row,
                { height: 'auto', backgroundColor: isDarkMode ? '#2F2F2F' : '#fff' },
              ]}
            >
              {row.children?.map((cell, cellIndex) => {
                const cellData = cell as TableCellNodeType;
                const isHeader =
                  cellData?.headerState === 3 ||
                  cellData?.headerState === 2 ||
                  cellData?.headerState === 1;

                const darkModeBackgroundColor = cellData?.backgroundColor
                  ? cellData.backgroundColor
                  : isDarkMode
                  ? '#3A3D42'
                  : '#f5f5f9';

                const childData = cell.children?.map((child, index) => (
                  <React.Fragment key={index}>
                    {renderNode({
                      node: child,
                      extraStyle: {
                        color: isDarkMode ? '#fff' : isHeader ? '#36454F' : '#000',
                        fontFamily: isHeader
                          ? FONT_FAMILY.INTER_SEMIBOLD
                          : FONT_FAMILY.INTER_REGULAR,
                      },
                    })}
                  </React.Fragment>
                ));

                return (
                  <View
                    key={cellIndex}
                    style={[
                      styles.cell,
                      {
                        width: node?.colWidths[cellIndex],
                        minWidth: node?.colWidths[cellIndex],
                        backgroundColor: darkModeBackgroundColor,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.cellText,
                        isHeader && styles.headerCellText,
                        {
                          fontFamily: isHeader ? FONT_FAMILY.INTER_BOLD : FONT_FAMILY.INTER_REGULAR,
                        },
                      ]}
                    >
                      {childData}
                    </Text>
                  </View>
                );
              })}
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
};
