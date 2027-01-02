<script lang="ts">
  import { Button, DatePicker, Form, FormItem, Input, Select, createForm } from '$lib';

  // The lab of the Form (e2e/form.spec.ts). Every form has its test ids; the tests read geometry and focus.
  const basic = createForm();
  const editable = createForm();
  const tall = createForm();
  const ime = createForm();
  let message = $state('Short');
  let finished = $state('');
  let failed = $state('');

  const long = 'A long message that needs more than one line to be shown in this narrow column of the form';
  const rows = Array.from({ length: 40 }, (_, index) => index + 1);
</script>

<main style="padding: 16px; display: grid; gap: 32px; justify-items: start">
  <section data-testid="lab-basic" style="width: 100%; max-width: 600px">
    <Form
      form={basic}
      name="basic"
      labelCol={{ span: 6 }}
      wrapperCol={{ span: 18 }}
      initialValues={{ user: '', pass: '', check: '' }}
      onfinish={(values) => (finished = JSON.stringify(values))}
      onfinishfailed={(info) => (failed = info.errorFields.map((field) => field.name.join('.')).join(','))}
    >
      <FormItem name="user" label="Username" rules={[{ required: true, message: 'Please input your username' }]} data-testid="item-user">
        {#snippet children(field)}
          <Input bind:value={field.value} status={field.status} data-testid="input-user" {...field.attrs} />
        {/snippet}
      </FormItem>
      <FormItem name="pass" label="Password" tooltip="Pick a strong password" data-testid="item-pass">
        {#snippet children(field)}
          <Input type="password" bind:value={field.value} data-testid="input-pass" {...field.attrs} />
        {/snippet}
      </FormItem>
      <FormItem
        name="check"
        label="Check"
        rules={[{ validator: () => Promise.reject(message === 'Short' ? 'Short' : long) }]}
        data-testid="item-check"
      >
        {#snippet children(field)}
          <Input bind:value={field.value} status={field.status} data-testid="input-check" {...field.attrs} />
        {/snippet}
      </FormItem>
      <FormItem label="Last" data-testid="item-last">
        <span data-testid="last-content">content</span>
      </FormItem>
      <FormItem wrapperCol={{ offset: 6, span: 18 }} data-testid="item-submit">
        <Button htmlType="submit" data-testid="basic-submit">Send</Button>
      </FormItem>
    </Form>
    <p>
      <Button data-testid="validate-check" onclick={() => basic.validateFields(['check']).catch(() => {})}>validate</Button>
      <Button data-testid="long-message" onclick={() => (message = 'Long')}>long</Button>
      <Button data-testid="short-message" onclick={() => (message = 'Short')}>short</Button>
      <Button data-testid="reset" onclick={() => basic.resetFields()}>reset</Button>
    </p>
    <p data-testid="finished">{finished}</p>
    <p data-testid="failed">{failed}</p>
  </section>

  <section data-testid="lab-vertical" style="width: 100%; max-width: 600px">
    <Form name="vertical" layout="vertical" initialValues={{ a: '', b: '' }}>
      <FormItem name="a" label="Field A" data-testid="v-item-a">
        {#snippet children(field)}<Input bind:value={field.value} data-testid="v-input-a" {...field.attrs} />{/snippet}
      </FormItem>
      <FormItem name="b" label="Field B" data-testid="v-item-b">
        {#snippet children(field)}<Input bind:value={field.value} data-testid="v-input-b" {...field.attrs} />{/snippet}
      </FormItem>
    </Form>
  </section>

  <section data-testid="lab-inline" style="width: 100%; max-width: 900px">
    <Form name="inline" layout="inline" initialValues={{ a: '', b: '' }}>
      <FormItem name="a" label="Field A" data-testid="i-item-a">
        {#snippet children(field)}<Input bind:value={field.value} data-testid="i-input-a" {...field.attrs} />{/snippet}
      </FormItem>
      <FormItem name="b" label="Field B" data-testid="i-item-b">
        {#snippet children(field)}<Input bind:value={field.value} data-testid="i-input-b" {...field.attrs} />{/snippet}
      </FormItem>
    </Form>
  </section>

  <section data-testid="lab-rtl" dir="rtl" style="width: 100%; max-width: 600px">
    <Form name="rtl" labelCol={{ span: 6 }} wrapperCol={{ span: 18 }} initialValues={{ a: '' }}>
      <FormItem name="a" label="Field A" rules={[{ required: true, message: 'needed' }]} data-testid="r-item-a">
        {#snippet children(field)}<Input bind:value={field.value} data-testid="r-input-a" {...field.attrs} />{/snippet}
      </FormItem>
    </Form>
  </section>

  <section data-testid="lab-feedback" style="width: 100%; max-width: 600px">
    <Form name="feedback" initialValues={{ s: 'x', w: 'x', e: 'x', v: 'x' }}>
      {#each [['s', 'success'], ['w', 'warning'], ['e', 'error'], ['v', 'validating']] as const as [name, status] (name)}
        <FormItem {name} label={status} hasFeedback validateStatus={status} help="{status} message" data-testid="f-item-{status}" required>
          {#snippet children(field)}
            <Input bind:value={field.value} status={field.status} data-testid="f-input-{status}" {...field.attrs}>
              {#snippet suffix()}{@render field.feedback?.()}{/snippet}
            </Input>
          {/snippet}
        </FormItem>
      {/each}
    </Form>
  </section>

  <section data-testid="lab-status" style="width: 100%; max-width: 600px">
    <!-- No field here is given its status by hand (specs/form.md, Revision S). -->
    <Form name="status" initialValues={{ text: 'abcdef', city: undefined }}>
      <FormItem name="text" label="Text" rules={[{ min: 6, message: 'too short' }]} data-testid="s-item-text">
        {#snippet children(field)}<Input bind:value={field.value} data-testid="s-input" {...field.attrs} />{/snippet}
      </FormItem>
      <FormItem name="city" label="City" rules={[{ required: true, message: 'needed' }]} data-testid="s-item-city">
        {#snippet children(field)}
          <Select bind:value={field.value} options={[{ value: 'oslo', label: 'Oslo' }]} {...field.attrs}>
            {#snippet popupRender(list)}{@render list()}<Input data-testid="s-panel-input" aria-label="Add a city" />{/snippet}
          </Select>
        {/snippet}
      </FormItem>
      <Button htmlType="submit" data-testid="s-submit">Send</Button>
    </Form>
  </section>

  <section data-testid="lab-ime" style="width: 100%; max-width: 600px">
    <Form form={ime} name="ime" initialValues={{ text: '' }}>
      <FormItem name="text" label="Text" rules={[{ min: 3, message: 'too short' }]} data-testid="ime-item">
        {#snippet children(field)}<Input bind:value={field.value} data-testid="ime-input" {...field.attrs} />{/snippet}
      </FormItem>
    </Form>
  </section>

  <section data-testid="lab-tall" style="width: 100%; max-width: 600px">
    <Form form={tall} name="tall" initialValues={{ ...Object.fromEntries(rows.map((row) => [`f${row}`, ''])) }}>
      {#each rows as row (row)}
        <FormItem
          name="f{row}"
          label="Field {row}"
          rules={row === 38 ? [{ required: true, message: 'Field 38 is required' }] : []}
          data-testid="tall-item-{row}"
        >
          {#snippet children(field)}<Input bind:value={field.value} data-testid="tall-input-{row}" {...field.attrs} />{/snippet}
        </FormItem>
      {/each}
      <Button htmlType="submit" data-testid="tall-submit">Submit tall</Button>
    </Form>
  </section>

  <section data-testid="lab-xs" style="width: 100%; max-width: 600px">
    <Form name="xs" initialValues={{ beside: '', above: '' }}>
      <FormItem name="beside" label="Beside" labelCol={{ xs: { span: 8 } }} wrapperCol={{ xs: { span: 16 } }} data-testid="xs-item-beside">
        {#snippet children(field)}<Input bind:value={field.value} data-testid="xs-input-beside" {...field.attrs} />{/snippet}
      </FormItem>
      <FormItem name="above" label="Above" labelCol={{ xs: 24, sm: 8 }} wrapperCol={{ xs: 24, sm: 16 }} data-testid="xs-item-above">
        {#snippet children(field)}<Input bind:value={field.value} data-testid="xs-input-above" {...field.attrs} />{/snippet}
      </FormItem>
    </Form>
  </section>

  <section data-testid="lab-reset" style="width: 100%; max-width: 600px">
    <Form name="native-reset" initialValues={{ text: 'start', plain: 'start', day: new Date(2026, 0, 15), empty: null }}>
      <FormItem name="text" label="Text">
        {#snippet children(field)}<Input bind:value={field.value} {...field.attrs} />{/snippet}
      </FormItem>
      <FormItem name="plain" label="Plain">
        {#snippet children(field)}<input bind:value={field.value} {...field.attrs} />{/snippet}
      </FormItem>
      <FormItem name="day" label="Day">
        {#snippet children(field)}<DatePicker bind:value={field.value} {...field.attrs} />{/snippet}
      </FormItem>
      <FormItem name="empty" label="Empty">
        {#snippet children(field)}<DatePicker bind:value={field.value} {...field.attrs} />{/snippet}
      </FormItem>
      <Button htmlType="reset" data-testid="native-reset">Reset</Button>
    </Form>
  </section>

  <section data-testid="lab-editable" style="width: 100%; max-width: 600px">
    <Form form={editable} name="editable" initialValues={{ note: '', plain: '' }}>
      <FormItem name="note" label="Note">
        <div contenteditable="" role="textbox" aria-label="Note" data-testid="editable-note">Note</div>
      </FormItem>
      <FormItem name="plain" label="Plain">
        <div contenteditable="plaintext-only" role="textbox" aria-label="Plain" data-testid="editable-plain">Plain</div>
      </FormItem>
    </Form>
    <Button onclick={() => editable.scrollToField(['note'], { focus: true })} data-testid="to-note">To note</Button>
    <Button onclick={() => editable.scrollToField(['plain'], { focus: true })} data-testid="to-plain">To plain</Button>
  </section>
</main>
