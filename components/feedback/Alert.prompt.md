Alert — inline contextual message for feedback, warnings, and confirmations; use within a page flow (not as a transient toast).

```jsx
<Alert intent="success" title="Saved">Your changes are live.</Alert>
<Alert intent="warning" title="Heads up">Your trial ends in 3 days.</Alert>
<Alert intent="danger" title="Couldn't connect" onDismiss={close}>Check your network and retry.</Alert>
```

`intent` sets color (`brand`/`success`/`warning`/`danger`/`neutral`). Add `title` for a bold lead, `icon` for a leading glyph, and `onDismiss` to render the × button.
