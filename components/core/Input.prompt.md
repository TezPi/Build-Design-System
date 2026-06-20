Input — single-line text field for forms; use for short free-text, email, search, numeric entry.

```jsx
<Input label="Email" type="email" placeholder="you@example.com" helperText="We never share it." />
<Input label="Amount" prefix="$" suffix="USD" defaultValue="0.00" />
<Input label="Workspace" invalid errorText="That name is taken." defaultValue="acme" />
```

Pass `label`, `helperText`, or `errorText` for the full field anatomy. `invalid` switches the border to danger and reveals `errorText`. `prefix`/`suffix` accept icon or text adornments. Focus shows the brand ring; height meets the 44px comfortable target.
