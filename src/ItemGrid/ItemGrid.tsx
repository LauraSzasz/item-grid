import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import Paper from "@mui/material/Paper";
import Toolbar from "@mui/material/Toolbar";
import type { ItemGridProps } from "./types";

export function ItemGrid<T>({
  items,
  getItemId,
  renderItem,
  itemsPerRow = 4,
  actions = [],
}: ItemGridProps<T>) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const selectedItems = items.filter((item) =>
    selectedIds.includes(getItemId(item)),
  );
  const selectedCount = selectedItems.length;
  const allSelected = items.length > 0 && selectedCount === items.length;
  const someSelected = selectedCount > 0 && !allSelected;

  function toggle(id: string) {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((x) => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  }

  function toggleAll() {
    setSelectedIds(allSelected ? [] : items.map(getItemId));
  }

  if (items.length === 0) {
    return <h5>No items to show</h5>;
  }

  return (
    <Box>
      <Toolbar disableGutters sx={{ gap: 1 }}>
        <Checkbox
          checked={allSelected}
          indeterminate={someSelected}
          onChange={toggleAll}
          slotProps={{ input: { "aria-label": "Select all items" } }}
        ></Checkbox>
        <h5 style={{ flexGrow: 1, margin: 0 }}>
          {selectedCount > 0
            ? `${selectedCount} selected`
            : `${items.length} items`}
        </h5>
        {actions.map((action) => (
          <Button
            key={action.id}
            size="small"
            startIcon={action.icon}
            disabled={selectedCount === 0}
            onClick={() => action.onRun(selectedItems)}
          >
            {action.label}
          </Button>
        ))}
      </Toolbar>

      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: `repeat(${itemsPerRow}, minmax(0, 1fr))`,
        }}
      >
        {items.map((item) => {
          const id = getItemId(item);
          const selected = selectedIds.includes(id);

          return (
            <Paper
              key={id}
              variant="outlined"
              sx={{
                p: 1.5,
                bgcolor: selected ? "action.selected" : "background.paper",
              }}
            >
              <Checkbox
                size="small"
                checked={selected}
                onChange={() => toggle(id)}
                slotProps={{ input: { "aria-label": `Select item ${id}` } }}
              />
              {renderItem(item)}
            </Paper>
          );
        })}
      </Box>
    </Box>
  );
}
