Badge — compact label for status, counts, and categories; use inline next to titles, in tables, and on cards.

```jsx
<Badge intent="success">Active</Badge>
<Badge intent="warning" dot>Pending</Badge>
<Badge intent="danger" tone="solid">Failed</Badge>
<Badge intent="brand">New</Badge>
```

`intent` sets the semantic color (`neutral`/`brand`/`success`/`warning`/`danger`). `tone` chooses `soft` (subtle fill, default) or `solid`. `dot` prefixes a status dot. Keep labels to one or two words.
