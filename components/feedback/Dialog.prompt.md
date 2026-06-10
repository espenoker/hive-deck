Centered modal with scrim. The one place a soft shadow is allowed.

```jsx
<Dialog open={open} onClose={close} title="Halt fleet?" accent
  footer={<><Button variant="ghost" onClick={close}>Cancel</Button>
           <Button variant="accent" onClick={halt}>Halt all</Button></>}>
  This stops all 47 machines immediately.
</Dialog>
```

Set `accent` (red top rule) for destructive confirmations. Click scrim or ✕ to close.
