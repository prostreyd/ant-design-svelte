<script lang="ts">
  import { TabPane, Tabs } from 'svelte-ant-design';
</script>

<Tabs aria-label="Account">
  <TabPane key="profile" label="Profile">Name, photo and contacts.</TabPane>
  <TabPane key="orders" label="Orders">Three orders are on the way.</TabPane>
  <TabPane key="settings" label="Settings">Language and notifications.</TabPane>
</Tabs>
