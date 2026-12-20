<script lang="ts">
import { legacyRoutes } from "#lib/config/legacy-routes.ts";
import { markUsed } from "#lib/utils/mark-used.ts";

const target = legacyRoutes["/auf-anfrage"];

markUsed(target);
</script>

<svelte:head>
	<title>Auf Anfrage | Robert Schäfer</title>
	<meta name="robots" content="noindex" />
	<meta http-equiv="refresh" content="0; url={target}" />
</svelte:head>

<main class="mx-auto max-w-3xl px-6 py-12 sm:px-8">
	<p>
		Weiterleitung zu
		<a href={target}>{target}</a>.
	</p>
</main>
