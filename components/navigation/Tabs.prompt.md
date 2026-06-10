Section tab bar — mono labels, red active underline.

```jsx
const [tab, setTab] = React.useState("fleet");
<Tabs value={tab} onChange={setTab} items={[
  {id:"fleet", label:"Fleet", count:47},
  {id:"alerts", label:"Alerts", count:3},
  {id:"map", label:"Map"},
]} />
```

Controlled via `value` / `onChange`.
