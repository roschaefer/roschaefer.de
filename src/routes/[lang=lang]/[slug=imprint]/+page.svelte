<script lang="ts">
import ImprintPage from "#lib/components/ImprintPage.svelte";

const { data } = $props();
</script>

<ImprintPage locale={data.locale} />
