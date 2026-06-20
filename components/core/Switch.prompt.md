Switch — binary on/off toggle for settings that apply immediately; use over a checkbox when the action is instant (not form-submitted).

```jsx
<Switch label="Email notifications" defaultChecked />
<Switch checked={dark} onChange={setDark} label="Dark mode" />
<Switch label="Locked" disabled />
```

Controlled with `checked` + `onChange(next)`, or uncontrolled with `defaultChecked`. The whole row is a 44px target. Add `label` for an inline caption.
