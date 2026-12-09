# Ant Design · coordinated forms, tables and feedback

Inspect `antd` imports, product wrappers, the active lock, `ConfigProvider`, any `App` wrapper and the actual CSS pipeline. Consider Ant when the task needs coordinated form rules, tabular comparison, filtering and row actions. A short list or a single field can use the existing application controls. Resolve the React implementation separately from other frameworks' similarly named libraries.

**Release gate.** `antd@6.7.3` declares two required peers, `react >=18.0.0` and `react-dom >=18.0.0`, and no optional peers. The isolated check used React and DOM 19.3.1. Inspect its resolved icon, CSS-in-JS, form and picker dependencies if the app imports them directly or uses an SSR adapter. [Package metadata](https://registry.npmjs.org/antd/6.7.3) · [Introduction](https://ant.design/docs/react/introduce/)

## Carry operational roles through the provider

```tsx
import { App, Button, ConfigProvider, Form, Input } from "antd";

function StationForm({ save }: { save: (code: string) => Promise<void> }) {
  const { message } = App.useApp();
  return <Form<{ code: string }> onFinish={async ({ code }) => {
    try { await save(code); message.success("Station saved"); }
    catch { message.error("Could not save. Your entry is still here."); }
  }}>
    <Form.Item name="code" label="Station code" rules={[{ required: true, whitespace: true }]}>
      <Input />
    </Form.Item>
    <Button type="primary" htmlType="submit">Save station</Button>
  </Form>;
}
export function Station({ save }: { save: (code: string) => Promise<void> }) {
  return <ConfigProvider theme={{ token: { colorPrimary: "#81321f", borderRadius: 2 },
    components: { Table: { headerBg: "#f2efe6" } } }}>
    <App><StationForm save={save} /></App>
  </ConfigProvider>;
}
```

Set brand, surface, text, status, focus, font, line height, radius and motion in `theme.token`. Use supported component tokens for exceptions such as table headers or row padding. Choose default, compact or dark algorithms to meet actual density and contrast needs. Verify their derived pairs and the light/dark portal surface. Preserve existing CSS-in-JS insertion or documented zero-runtime setup. Inspect whether `reset.css` is already imported, its scope/order and any other reset. For SSR, use the matching extraction or framework registry and the same cache/initial theme through hydration. [Theme](https://ant.design/docs/react/customize-theme/) · [SSR](https://ant.design/docs/react/server-side-rendering/)

## Protect the workflow

- A named `Form.Item` owns its child's value and change wiring. Set initial record values through the form, update a mounted form with its API, and preserve intentional reset/preserve behavior when changing records. A standalone input may use `value/onChange` or `defaultValue`. Use rules for field validation, `onFinish` for validated submission and app state for pending, retries and server errors. Associate server rejection with the right field and retain unaffected edits. [Form](https://ant.design/components/form/)
- For a table, use stable `rowKey`, explicit columns, supported `filters` and `onFilter` for local filtering or a controlled query for remote data. Drive `rowSelection.selectedRowKeys` and pagination from the owner when they survive refresh or page changes. Consume `onChange(pagination, filters, sorter, extra)` once. Define whether selection spans pages and reset an invalid page after filtering. Keep mobile headers/actions reachable, label controls in rows and give wide comparisons a scoped scroll region. [Table](https://ant.design/components/table/)
- Use `Modal` or `Drawer` with controlled `open`, the instance's actual callbacks and a surviving focus destination. Context-dependent messages, notifications and modal methods belong under `App.useApp()` or the supported hook and holder. Static calls may mount outside the current theme and locale. Set locale and `direction` at `ConfigProvider` and HTML direction where needed. Translate product labels and configure date-library locale separately. Inspect `getPopupContainer` for dropdowns and `getContainer` for modals/drawers. A shared popup resolver must handle a missing trigger. Check stacking, Escape, names and return focus from the actual row. [ConfigProvider](https://ant.design/components/config-provider/) · [App context](https://ant.design/components/app/)

**Evidence.** The provider/form/context example type-checked with 6.7.3. Table interaction, responsive overflow, feedback announcements, portals and SSR are documented implementation checks awaiting a consuming application.
