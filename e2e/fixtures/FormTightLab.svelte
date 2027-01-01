<script lang="ts">
  /* Forms with texts longer than their room, on narrow screens and with a hidden field (`/#form-tight`). */
  import { Button, Checkbox, Col, Form, FormItem, Input, Row, Select, Space, Switch, createForm } from '$lib';

  const WORD = 'W'.repeat(80);
  const LONG = 'A very long label that does not fit in the column of any form and goes on and on';
  const hidden = createForm();
  const shift = createForm();
  const far = createForm();
  const press = createForm();
  const line = createForm();
  const TWO_LINES = 'This does not look like an email address, check it for a missing sign or a dot, please';
  let sent = $state(0);
  let found = $state(0);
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

  <section data-testid="press" style="max-width: 288px">
    <Form
      form={press}
      layout="vertical"
      validateTrigger="blur"
      initialValues={{ mail: '', code: '1234' }}
      onfinish={() => (sent += 1)}
      onfinishfailed={() => (sent += 1)}
      scrollToFirstError={false}
    >
      <FormItem
        name="mail"
        label="Email"
        rules={[{ type: 'email', message: TWO_LINES }]}
        data-testid="press-item"
      >
        {#snippet children(field)}<Input bind:value={field.value} data-testid="press-mail" {...field.attrs} />{/snippet}
      </FormItem>
      <!-- A control of one's own that gives its value when it is left. -->
      <FormItem
        name="code"
        label="Code"
        validateTrigger="change"
        rules={[{ len: 4, message: TWO_LINES }]}
        data-testid="press-code-item"
      >
        {#snippet children(field)}
          <input
            value={field.value}
            onchange={(event) => (field.value = event.currentTarget.value)}
            data-testid="press-code"
            {...field.attrs}
          />
        {/snippet}
      </FormItem>
      <Button htmlType="submit" data-testid="press-send">Send</Button>
      <Button data-testid="press-reset" onclick={() => press.resetFields()}>Reset</Button>
      <Button data-testid="press-next" onclick={() => (found = press.getFieldError('mail').length)}>Next</Button>
    </Form>
    <span data-testid="press-sent">{sent}</span>
    <span data-testid="press-found">{found}</span>
  </section>

  <section data-testid="wrapped" style="max-width: 600px">
    <Form layout="vertical">
      <FormItem label="Bare"><Input data-testid="wrapped-bare" /></FormItem>
      <FormItem label="Div"><div><Input data-testid="wrapped-div" /></div></FormItem>
      <FormItem label="Select">
        <div data-testid="wrapped-select"><Select style="width: 100%" aria-label="select" options={[]} /></div>
      </FormItem>
      <FormItem label="Own width"><div data-testid="wrapped-own" style="width: 200px"><Input /></div></FormItem>
      <FormItem label="Row">
        <Row>
          <Col span={12} data-testid="wrapped-half"><Input /></Col>
          <Col span={12}><Input /></Col>
        </Row>
      </FormItem>
      <FormItem label="Nested"><FormItem><Input data-testid="wrapped-nested" /></FormItem></FormItem>
      <FormItem label="Beside">
        <Input data-testid="wrapped-beside" />
        <div data-testid="wrapped-unit" style="width: 40px; flex: none">kg</div>
      </FormItem>
      <FormItem label="Text" data-testid="wrapped-text"><div><Input data-testid="wrapped-by-text" /></div>&nbsp;kg</FormItem>
      <FormItem label="Own and text" data-testid="wrapped-own-text"><div style="width: 120px"><Input /></div>&nbsp;USD</FormItem>
      <FormItem label="Contents" data-testid="wrapped-contents"><div style="display: contents"><Input /><Button>Find</Button></div></FormItem>
      <FormItem label="Button"><Button data-testid="wrapped-button">Go</Button></FormItem>
      <FormItem label="Space"><Space data-testid="wrapped-space"><Button>One</Button><Button>Two</Button></Space></FormItem>
    </Form>
  </section>

  <section data-testid="line" style="max-width: 700px">
    <Form form={line} layout="inline" initialValues={{ a: '', b: false, c: false }}>
      <FormItem name="a" label="A" rules={[{ required: true, message: TWO_LINES }]} data-testid="line-a">
        {#snippet children(field)}<Input bind:value={field.value} {...field.attrs} />{/snippet}
      </FormItem>
      <Button data-testid="line-after">Go</Button>
      <FormItem name="b" label="B" rules={[{ validator: () => Promise.reject('Turn it on') }]} data-testid="line-b">
        {#snippet children(field)}<Switch bind:checked={field.value} {...field.attrs} />{/snippet}
      </FormItem>
      <FormItem name="c" label="C" rules={[{ validator: () => Promise.reject(WORD) }]} data-testid="line-c">
        {#snippet children(field)}<Switch bind:checked={field.value} {...field.attrs} />{/snippet}
      </FormItem>
    </Form>
  </section>

  <section data-testid="hints" style="max-width: 460px">
    <Form layout="inline">
      <FormItem label="Name" extra="As it stands in the passport, with the second name when there is one" data-testid="hint-long"><Input /></FormItem>
      <FormItem label="Letters" extra={WORD} data-testid="hint-word"><Switch /></FormItem>
      <FormItem label="News" extra="Once a week, never more" data-testid="hint-short"><Switch /></FormItem>
    </Form>
  </section>
</main>
