import { List, ListItem, ListItemText } from "@mui/material";

export default function URLList({ items }) {
  return (
    <List>
      {items.map(([code, url]) => (
        <ListItem key={code}>
          <ListItemText primary={`localhost:3000/${code}`} secondary={url} />
        </ListItem>
      ))}
    </List>
  );
}
