<script lang="ts">
import RedactedClientPage from "#lib/components/RedactedClientPage.svelte";
import { markUsed } from "#lib/utils/mark-used.ts";

const { data } = $props();
markUsed(() => [RedactedClientPage, data]);
</script>

<RedactedClientPage locale={data.locale} />
