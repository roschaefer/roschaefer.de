<script lang="ts">
import PrivacyPage from "#lib/components/PrivacyPage.svelte";
import { markUsed } from "#lib/utils/mark-used.ts";

const { data } = $props();
markUsed(() => [PrivacyPage, data]);
</script>

<PrivacyPage locale={data.locale} />
