// The picture on the card of every component on the components overview page: a silhouette drawn in
// `components/Wireframe.svelte` (blue lines for a ready component, grey dashes for a planned one). A test keeps this
// list in step with the roadmap in `pages.ts`, so a component that is added there cannot get a card without a picture.

/** Every component of the roadmap, the ready ones first. */
export const WIREFRAMES = [
  'Button',
  'Input',
  'Checkbox',
  'Radio',
  'Switch',
  'Select',
  'Tooltip',
  'Popover',
  'Grid',
  'Spin',
  'Message',
  'Menu',
  'Modal',
  'Form',
  'Notification',
  'Icon',
  'Typography',
  'Dropdown',
  'Space',
  'DatePicker',
  'TimePicker',
  'Drawer',
  'Pagination',
  'Empty',
  'Tree',
  'Table',
  'Popconfirm',
  'Tag',
  'Badge',
  'Skeleton',
  'Tabs',
  'Card',
  'Divider',
  'Alert',
  'ConfigProvider'
] as const;
