<script lang="ts">
import PrivacyPage from "#lib/components/PrivacyPage.svelte";

const { data } = $props();
</script>

<PrivacyPage locale={data.locale} />
