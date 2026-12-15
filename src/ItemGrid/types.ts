import type { ReactNode } from 'react';

export interface BulkAction<T> {
  id: string;
  label: string;
  icon?: ReactNode;
  onRun: (selectedItems: T[]) => void;
}

export interface ItemGridProps<T> {
  items: T[];
  getItemId: (item: T) => string;
  renderItem: (item: T) => ReactNode;
  itemsPerRow?: number;
  actions?: BulkAction<T>[];
}