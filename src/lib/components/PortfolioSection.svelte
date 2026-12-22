<script lang="ts">
import type { Snippet } from "svelte";

interface Props {
	id: string;
	eyebrow: string;
	title: string;
	intro?: string;
	children: Snippet;
}

const { id, eyebrow, title, intro, children }: Props = $props();
</script>

<section aria-labelledby={`${id}-title`} {id} class="space-y-8">
	<div class="space-y-3">
		<p class="text-sm font-semibold uppercase tracking-[0.32em] text-[var(--color-brand-cyan)]">
			{eyebrow}
		</p>
		<h2 id={`${id}-title`} class="theme-heading">{title}</h2>
		{#if intro}
			<p>{intro}</p>
		{/if}
	</div>

	{@render children()}
</section>
