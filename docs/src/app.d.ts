// See https://svelte.dev/docs/kit/types#app.d.ts
declare global {
  namespace App {
    interface PageData {
      article?: {
        slug: string;
        component: import('svelte').Component;
      } | null;
      lang: import('#docs/i18n').Lang;
    }
  }
}

export {};
