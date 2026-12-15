import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { ItemGrid } from './ItemGrid';

interface TestItem {
  id: string;
  name: string;
}

const items: TestItem[] = [
  { id: 'a', name: 'Aaa' },
  { id: 'b', name: 'Bbb' },
  { id: 'c', name: 'Ccc' },
];

const getItemId = (item: TestItem) => item.id;
const renderItem = (item: TestItem) => <span>{item.name}</span>;

describe('ItemGrid', () => {
  it('renders the content the caller provides for each item', () => {
    render(<ItemGrid items={items} getItemId={getItemId} renderItem={renderItem} />);

    expect(screen.getByText('Aaa')).toBeInTheDocument();
    expect(screen.getByText('Bbb')).toBeInTheDocument();
    expect(screen.getByText('Ccc')).toBeInTheDocument();
  });

  it('selects all items when Select All is clicked', async () => {
    const user = userEvent.setup();
    render(<ItemGrid items={items} getItemId={getItemId} renderItem={renderItem} />);

    await user.click(screen.getByRole('checkbox', { name: 'Select all items' }));

    expect(screen.getByRole('checkbox', { name: 'Select item a' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Select item b' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Select item c' })).toBeChecked();
    expect(screen.getByText('3 selected')).toBeInTheDocument();
  });

  it('runs a bulk action with the selected items', async () => {
    const user = userEvent.setup();
    const onRun = vi.fn();

    render(
      <ItemGrid
        items={items}
        getItemId={getItemId}
        renderItem={renderItem}
        actions={[{ id: 'delete', label: 'Delete selected', onRun }]}
      />,
    );

    await user.click(screen.getByRole('checkbox', { name: 'Select item a' }));
    await user.click(screen.getByRole('checkbox', { name: 'Select item c' }));
    await user.click(screen.getByRole('button', { name: 'Delete selected' }));

    expect(onRun).toHaveBeenCalledWith([items[0], items[2]]);
  });
});