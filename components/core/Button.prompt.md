Button — the primary interactive control for actions; use for submit, confirm, navigate, and call-to-action.

```jsx
<Button variant="primary" size="md" onClick={save}>Save changes</Button>
<Button variant="secondary" iconLeft={<PlusIcon/>}>New project</Button>
<Button variant="ghost" size="sm">Cancel</Button>
<Button variant="danger">Delete</Button>
<Button variant="primary" size="lg">Get started</Button>
```

Variants: `primary` (brand fill), `secondary` (outline on surface), `ghost` (text-only, hover wash), `danger` (destructive). Sizes: `sm` (32px), `md` (44px, default), `lg` (CTA, 48px). Hover brightens one level, press darkens and drops the shadow, disabled lowers opacity + not-allowed cursor, focus shows the ring. Pass `iconLeft`/`iconRight` for icons (10–12px gap) and `fullWidth` to stretch.
