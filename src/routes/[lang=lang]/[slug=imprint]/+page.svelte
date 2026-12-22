<script lang="ts">
import ImprintPage from "#lib/components/ImprintPage.svelte";
import { markUsed } from "#lib/utils/mark-used.ts";

const { data } = $props();
markUsed(() => [ImprintPage, data]);
</script>

<ImprintPage locale={data.locale} />
