import { useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import CssBaseline from "@mui/material/CssBaseline";
import DeleteIcon from "@mui/icons-material/Delete";
import ArchiveIcon from "@mui/icons-material/Archive";
import { ItemGrid } from "./ItemGrid/ItemGrid";
import type { BulkAction } from "./ItemGrid/types";
import { products, type Product } from "./demo/products";
import { users, type User } from "./demo/users";

export default function App() {
  const [productList, setProductList] = useState<Product[]>(products);
  const [userList, setUserList] = useState<User[]>(users);

  const productActions: BulkAction<Product>[] = [
    {
      id: "delete",
      label: "Delete selected",
      icon: <DeleteIcon />,
      onRun: (selected) => {
        const ids = new Set(selected.map((product) => product.id));
        setProductList((current) =>
          current.filter((product) => !ids.has(product.id)),
        );
      },
    },
    {
      id: "archive",
      label: "Archive",
      icon: <ArchiveIcon />,
      onRun: (selected) => console.log("Archiving", selected),
    },
  ];

  const userActions: BulkAction<User>[] = [
    {
      id: "delete",
      label: "Delete selected",
      icon: <DeleteIcon />,
      onRun: (selected) => {
        const ids = new Set(selected.map((user) => user.userId));
        setUserList((current) =>
          current.filter((user) => !ids.has(user.userId)),
        );
      },
    },
  ];

  return (
    <>
      <CssBaseline />
      <Container sx={{ py: 4 }}>
        <h5>Products</h5>
        <ItemGrid
          items={productList}
          getItemId={(product) => product.id}
          itemsPerRow={6}
          actions={productActions}
          renderItem={(product) => (
            <Box>
              <h3>{product.name}</h3>
              <h2>€{product.price.toFixed(2)}</h2>
              <h5>{product.category}</h5>
            </Box>
          )}
        />

        <h5>Users</h5>
        <ItemGrid
          items={userList}
          getItemId={(user) => String(user.userId)}
          itemsPerRow={6}
          actions={userActions}
          renderItem={(user) => (
            <Box>
              <h3>{user.fullName}</h3>
              <h5 style={{ overflowWrap: 'anywhere' }}>{user.email}</h5>
            </Box>
          )}
        />
      </Container>
    </>
  );
}
