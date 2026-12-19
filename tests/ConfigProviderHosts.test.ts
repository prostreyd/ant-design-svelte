// The `message` and `notification` keys of a ConfigProvider (specs/config-provider.md, Q9, Q10, C12, C13): a host takes
// the key of the providers above it under its own props; with no host, the layer of the library takes the key of the
// outermost provider, over `message.config()`.
import { cleanup, render } from '@testing-library/svelte';
import { tick } from 'svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { removeLayer as removeMessageLayer } from '../src/lib/Message/layer';
import { message } from '../src/lib/Message/message';
import { getSnapshot as messageSnapshot, resetMessages } from '../src/lib/Message/store';
import { removeLayer as removeNotificationLayer } from '../src/lib/Notification/layer';
import { notification } from '../src/lib/Notification/notification';
import { getSnapshot as notificationSnapshot, resetNotifications } from '../src/lib/Notification/store';
import ru from '../src/lib/DatePicker/locales/ru';
import { boxes, settle } from './helpers/message';
import ConfigHostHarness from './fixtures/ConfigHostHarness.svelte';

afterEach(() => {
  cleanup();
  removeMessageLayer();
  removeNotificationLayer();
  resetMessages();
  resetNotifications();
  vi.useRealTimers();
});

const KEYS = {
  message: { top: 40, duration: 7, maxCount: 2, classNames: { list: 'ads-test-key' } },
  notification: { placement: 'bottomLeft', duration: 9, classNames: { list: 'ads-test-key' } }
};

describe('ConfigProvider: the message and notification keys', () => {
  it('C12: with no host the settings come from the key of the outermost provider', async () => {
    render(ConfigHostHarness, { props: { config: KEYS } });
    message.info('Saved');
    notification.open({ title: 'Done' });
    await tick();
    expect(messageSnapshot().settings).toMatchObject({ top: 40, duration: 7, maxCount: 2 });
    expect(notificationSnapshot().settings).toMatchObject({ placement: 'bottomLeft', duration: 9 });
    expect(document.querySelector('.ads-message-list')).toHaveClass('ads-test-key');
  });

  it('C12: message.config() is under the key; a message option over both', async () => {
    vi.useFakeTimers();
    message.config({ duration: 1, top: 10 });
    render(ConfigHostHarness, { props: { config: { message: { duration: 7 } } } });
    expect(messageSnapshot().settings).toMatchObject({ duration: 7, top: 10 });
    message.info('Short', 0.5);
    message.info('Inherited');
    await tick();
    await settle(499);
    expect(boxes()).toHaveLength(2);
    await settle(1);
    expect(boxes()).toHaveLength(1);
    expect(boxes()[0]).toHaveTextContent('Inherited');
    await settle(6499);
    expect(boxes()).toHaveLength(1);
    await settle(1);
    expect(boxes()).toHaveLength(0);
  });

  it('C12: a change of the key reaches the open layer; the provider gone, the key goes', async () => {
    const view = render(ConfigHostHarness, { props: { config: { message: { top: 40 } } } });
    message.info('Saved');
    await tick();
    await view.rerender({ config: { message: { top: 60 } } });
    await tick();
    expect(messageSnapshot().settings.top).toBe(60);
    view.unmount();
    await tick();
    expect(messageSnapshot().settings.top).toBeUndefined();
  });

  it('C13: a host takes the key of the providers above for what it leaves unset; its own props win', async () => {
    render(ConfigHostHarness, { props: { config: KEYS, hosts: true, hostProps: { duration: 2, classNames: { list: 'ads-test-own' } } } });
    await tick();
    expect(messageSnapshot().settings).toMatchObject({ top: 40, duration: 2, maxCount: 2 });
    expect(messageSnapshot().settings.classNames).toMatchObject({ list: 'ads-test-key ads-test-own' });
    expect(notificationSnapshot().settings).toMatchObject({ placement: 'bottomLeft', duration: 2 });
  });

  it('C5, C6, C13: a host merges labels and styles and carries the direction and theme outside', async () => {
    render(ConfigHostHarness, { props: {
      config: {
        locale: ru, direction: 'rtl', theme: { algorithm: 'dark' },
        message: { labels: { info: 'Key', close: 'Dismiss' }, styles: { list: { padding: '4px', margin: '2px' } } }
      },
      hosts: true,
      hostProps: { labels: { info: 'Host' }, styles: { list: { padding: '8px' } } }
    } });
    message.info('Draft');
    await tick();
    const list = document.querySelector<HTMLElement>('.ads-message-list')!;
    expect(list).toHaveAttribute('dir', 'rtl');
    expect(list).toHaveAttribute('data-ads-theme', 'dark');
    expect(list.style.padding).toBe('8px');
    expect(list.style.margin).toBe('2px');
    expect(messageSnapshot().settings.labels).toMatchObject({ info: 'Host', close: 'Dismiss', success: 'Готово' });
  });

  it('C13: no message or notification key leaves the host props and defaults intact', () => {
    render(ConfigHostHarness, { props: { hosts: true, hostProps: { top: 12 } } });
    expect(messageSnapshot().settings).toMatchObject({ top: 12, duration: 3 });
    expect(notificationSnapshot().settings.top).toBe(12);
  });
});
