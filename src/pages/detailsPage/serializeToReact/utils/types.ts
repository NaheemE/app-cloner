export type TableNodeType = {
  children: TableRowNodeType[];
  colWidths: number[];
};

export type TableRowNodeType = {
  children: TableCellNodeType[];
  height?: number;
};

export type TableCellNodeType = {
  children: any[];
  colSpan?: number;
  rowSpan?: number;
  backgroundColor?: string;
  headerState?: number;
};

export interface ListNodeType {
  type: 'list';
  tag: string;
  listType: string;
  children: any[];
}
