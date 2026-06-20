Card — elevated surface container for grouping related content; use for list items, tiles, panels, and clickable summaries.

```jsx
<Card elevation="sm">
  <Card.Title>Usage this month</Card.Title>
  <Card.Body>You've shipped 24 designs across 3 projects.</Card.Body>
  <Card.Footer>
    <Button size="sm">View report</Button>
    <Button size="sm" variant="ghost">Dismiss</Button>
  </Card.Footer>
</Card>

<Card interactive elevation="md">…</Card>
```

`interactive` adds a hover lift for clickable cards. `elevation` picks the layered-shadow depth (`none`/`sm`/`md`/`lg`). Set `padded={false}` for full-bleed media. Slots (`Card.Title`, `Card.Body`, `Card.Footer`) are optional — compose freely.
