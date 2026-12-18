<script lang="ts">
import RedactedClientPage from "#lib/components/RedactedClientPage.svelte";

const { data } = $props();
</script>

<RedactedClientPage locale={data.locale} />
