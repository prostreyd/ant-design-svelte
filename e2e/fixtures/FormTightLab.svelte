<script lang="ts">
  /* Forms with texts longer than their room, on narrow screens and with a hidden field (`/#form-tight`). */
  import { Button, Checkbox, Form, FormItem, Input, Select, createForm } from '$lib';

  const WORD = 'W'.repeat(80);
  const LONG = 'A very long label that does not fit in the column of any form and goes on and on';
  const hidden = createForm();
  const shift = createForm();
  const far = createForm();
  const rows = Array.from({ length: 30 }, (_, index) => index + 1);
</script>

<main style="padding: 16px; display: grid; grid-template-columns: minmax(0, 1fr); gap: 32px">
  {#each ['horizontal', 'vertical', 'inline'] as const as layout (layout)}
    <section data-testid="words-{layout}">
      <Form {layout} labelCol={{ span: 8 }} wrapperCol={{ span: 16 }}>
        <FormItem label={WORD} help={WORD} extra={WORD} validateStatus="error"><Input aria-label="word {layout}" /></FormItem>
      </Form>
    </section>
    <section data-testid="long-{layout}">
      <Form {layout} labelCol={{ span: 8 }} wrapperCol={{ span: 16 }} requiredMark="optional">
        <FormItem label={LONG} tooltip="Tip"><Input aria-label="long {layout}" /></FormItem>
      </Form>
    </section>
  {/each}

  <section data-testid="star">
    <Form labelCol={{ span: 8 }} wrapperCol={{ span: 16 }}>
      <FormItem label={LONG} required><Input aria-label="star" /></FormItem>
    </Form>
  </section>

  <section data-testid="wrap">
    <Form labelCol={{ span: 8 }} wrapperCol={{ span: 16 }} labelWrap requiredMark="optional">
      <FormItem label={LONG}><Input aria-label="wrap" /></FormItem>
    </Form>
  </section>

  <section data-testid="wrap-word">
    <Form labelCol={{ span: 8 }} wrapperCol={{ span: 16 }} labelWrap>
      <FormItem label={WORD} required><Input aria-label="wrap word" /></FormItem>
    </Form>
    <Form layout="vertical"><FormItem label={WORD} required><Input aria-label="vertical word" /></FormItem></Form>
  </section>

  <section data-testid="icon">
    <Form labelCol={{ span: 8 }} wrapperCol={{ span: 16 }} tooltip={{ icon: WORD }}>
      <FormItem label="Name" tooltip="Tip"><Input aria-label="icon" /></FormItem>
    </Form>
  </section>

  <section data-testid="lines">
    <Form layout="inline">
      {#each rows.slice(0, 8) as row (row)}
        <FormItem label="Field {row}"><Input aria-label="line {row}" /></FormItem>
      {/each}
    </Form>
  </section>

  <section data-testid="mixed">
    <Form layout="inline">
      <FormItem label="Vertical" layout="vertical"><Input aria-label="mixed" /></FormItem>
    </Form>
  </section>

  {#each ['small', 'medium', 'large'] as const as size (size)}
    <section data-testid="size-{size}">
      <Form {size} labelCol={{ span: 8 }} wrapperCol={{ span: 16 }}>
        <FormItem label="Input"><Input aria-label="input {size}" /></FormItem>
        <FormItem label="Select"><Select aria-label="select {size}" options={[]} /></FormItem>
        <FormItem label="Checkbox"><Checkbox>Yes</Checkbox></FormItem>
      </Form>
    </section>
  {/each}

  <section data-testid="shift">
    <Form form={shift} initialValues={{ a: '', b: '' }}>
      <FormItem name="a" label="A" rules={[{ required: true, message: 'Needed' }]} data-testid="shift-a">
        {#snippet children(field)}<Input bind:value={field.value} {...field.attrs} />{/snippet}
      </FormItem>
      <FormItem name="b" label="B" data-testid="shift-b">
        {#snippet children(field)}<Input bind:value={field.value} {...field.attrs} />{/snippet}
      </FormItem>
      <Button data-testid="shift-check" onclick={() => shift.validateFields(['a']).catch(() => {})}>Check</Button>
    </Form>
  </section>

  <section data-testid="hidden">
    <Form form={hidden} initialValues={{ gone: '', closed: '', seen: '' }}>
      {#each ['gone', 'closed', 'seen'] as name (name)}
        <div style:display={name === 'closed' ? 'none' : undefined}>
          <FormItem {name} label={name} hidden={name === 'gone'} rules={[{ required: true }]}>
            {#snippet children(field)}<Input bind:value={field.value} data-testid="hidden-{name}" {...field.attrs} />{/snippet}
          </FormItem>
        </div>
      {/each}
      <Button htmlType="submit" data-testid="hidden-submit">Send</Button>
    </Form>
  </section>

  <section data-testid="far">
    <Form form={far} layout="vertical" initialValues={Object.fromEntries(rows.map((row) => [`f${row}`, '']))}>
      {#each rows as row (row)}
        <FormItem name="f{row}" label="Field {row}" rules={row === 4 ? [{ required: true }] : []} data-testid="far-{row}">
          {#snippet children(field)}<Input bind:value={field.value} {...field.attrs} />{/snippet}
        </FormItem>
      {/each}
      <Button htmlType="submit" data-testid="far-submit">Send</Button>
    </Form>
  </section>
</main>
