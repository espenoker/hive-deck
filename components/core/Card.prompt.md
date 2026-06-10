Flat tile container — HIVE's primary surface. No drop shadow; uses color + hairline border.

```jsx
<Card title="Fleet status" action={<IconButton label="Expand"><Expand/></IconButton>}>
  …content…
</Card>
<Card surface="inverse" pad="lg">Dark tile</Card>
```

`surface`: `raised | sunken | inverse`. `bordered` for a hairline edge. `pad` (`none|md|lg`) only applies when there's no `title` header.
