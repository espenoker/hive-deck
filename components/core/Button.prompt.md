Primary action control — use for the main action in any view; pair one `primary` with `secondary`/`ghost` for lesser actions.

```jsx
<Button variant="primary" onClick={deploy}>Deploy fleet</Button>
<Button variant="secondary" size="sm">Cancel</Button>
<Button variant="accent" iconLeft={<AlertIcon/>}>Halt all</Button>
```

Variants: `primary` (navy), `secondary` (navy outline), `ghost` (text), `accent` (Hive Red — reserve for high-stakes / alert actions). Sizes `sm | md | lg`. `block` stretches full width. Sharp corners, no scale-down on press.
