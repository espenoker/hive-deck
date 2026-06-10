Single-line text field with optional mono label, hint and error.

```jsx
<Input label="Fleet name" placeholder="North yard" required />
<Input label="Machine ID" mono error="Not found" defaultValue="LDR-0427" />
```

`mono` switches the value to IBM Plex Mono (IDs/coordinates). `error` paints the field red. Focus shows a 2px Hive Red ring.
