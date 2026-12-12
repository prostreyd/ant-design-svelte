// Data of the home page: the components it lists and the orders of its live example.
import { componentGroups, type SitePath } from '#docs/pages';

/** The groups of the sidebar with their ready components only, so a component that gets a page appears by itself. */
export const homeGroups = componentGroups
  .map((group) => ({
    title: group.title,
    items: group.items.flatMap((item) => (item.phase === 'now' && item.path ? [{ name: item.name, path: item.path as SitePath }] : []))
  }))
  .filter((group) => group.items.length > 0);

export interface Order {
  key: string;
  id: string;
  customer: string;
  status: 'Paid' | 'Pending' | 'Refunded' | 'Shipped';
  amount: number;
  date: string;
}

/** Made-up orders for the example screen. */
export const orders: Order[] = [
  { key: '1', id: '#10241', customer: 'Aigerim Sadykova', status: 'Paid', amount: 1240, date: '2026-12-11' },
  { key: '2', id: '#10240', customer: 'Lucas Martin', status: 'Pending', amount: 320, date: '2026-12-11' },
  { key: '3', id: '#10239', customer: 'Mei Chen', status: 'Shipped', amount: 860, date: '2026-12-10' },
  { key: '4', id: '#10238', customer: 'Omar Haddad', status: 'Refunded', amount: 145, date: '2026-12-10' },
  { key: '5', id: '#10237', customer: 'Sofia Rossi', status: 'Paid', amount: 2100, date: '2026-12-09' },
  { key: '6', id: '#10236', customer: 'Daniyar Abenov', status: 'Shipped', amount: 540, date: '2026-12-09' },
  { key: '7', id: '#10235', customer: 'Emma Schulz', status: 'Pending', amount: 75, date: '2026-12-08' },
  { key: '8', id: '#10234', customer: 'Yuki Tanaka', status: 'Paid', amount: 990, date: '2026-12-08' }
];

export const statusColor: Record<Order['status'], 'success' | 'warning' | 'processing' | 'default'> = {
  Paid: 'success',
  Pending: 'warning',
  Shipped: 'processing',
  Refunded: 'default'
};

export const money = (n: number): string => `$${n.toLocaleString('en-US')}`;
