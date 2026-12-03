<script lang="ts">
  import { Pagination, type PaginationLocale } from 'svelte-ant-design';

  const russian: Partial<PaginationLocale> = {
    label: 'Страницы',
    prevPage: 'Предыдущая страница',
    nextPage: 'Следующая страница',
    prev5: 'Назад на 5 страниц',
    next5: 'Вперёд на 5 страниц',
    pageNumber: (page) => `Страница ${page}`,
    itemsPerPage: 'на странице',
    pageSize: 'Размер страницы',
    jumpTo: 'Перейти',
    jumpToUnit: 'стр.',
    jumpToConfirm: 'ОК'
  };
</script>

<div class="stack">
  <div class="field">
    <span class="caption">locale: the texts you name replace the English ones</span>
    <Pagination locale={russian} current={6} total={500} showQuickJumper />
  </div>
</div>

<style>
  .stack {
    display: grid;
    justify-items: start;
    gap: 16px;
    max-width: 100%;
  }

  .field {
    display: grid;
    /* The column is as wide as the field, so a row that does not wrap scrolls and the texts still wrap. */
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    gap: 8px;
    max-width: 100%;
    overflow-x: auto;
    padding: 4px;
  }

  .caption {
    color: var(--ads-color-text-secondary);
    font-size: 12px;
  }
</style>
