<script lang="ts">
import type { Snippet } from "svelte";

import ThemeToggle from "#lib/components/ThemeToggle.svelte";
import { otherLocale as otherLocaleOf } from "#lib/config/locale-routes.ts";
import type { Locale } from "#lib/i18n.ts";
import * as m from "#lib/paraglide/messages.js";
import { markUsed } from "#lib/utils/mark-used.ts";

type FooterLink = {
	href: string;
	label: string;
};

interface Props {
	locale: Locale;
	homeHref: string;
	homeLabel: string;
	currentPath: string;
	alternatePath: string;
	footerLinks: FooterLink[];
	mainClass: string;
	topNav?: Snippet;
	children: Snippet;
}

const {
	locale,
	homeHref,
	homeLabel,
	currentPath,
	alternatePath,
	footerLinks,
	mainClass,
	topNav,
	children,
}: Props = $props();

const otherLocale = $derived(otherLocaleOf(locale));

markUsed(() => [
	m,
	locale,
	homeHref,
	homeLabel,
	currentPath,
	alternatePath,
	footerLinks,
	mainClass,
	topNav,
	children,
	otherLocale,
	ThemeToggle,
]);
</script>

<div class="min-h-screen">
	<div class="print-screen">
		<header class="mx-auto max-w-6xl px-6 py-6 sm:px-8 lg:px-12">
			<div class="flex flex-wrap items-center justify-between gap-4">
				<a class="theme-heading font-semibold uppercase tracking-[0.28em] no-underline" href={homeHref}>
					{homeLabel}
				</a>
				<div class="ml-auto flex flex-wrap items-center justify-end gap-6 text-right">
					<nav aria-label={m.lang_switch({}, { locale })}>
						<ul class="flex list-none gap-3 p-0 text-sm uppercase tracking-[0.2em]">
							<li>
								<a
									aria-current="page"
									class="rounded-full border border-[var(--color-brand-line)] px-3 py-1 no-underline"
									href={currentPath}
								>
									{locale.toUpperCase()}
								</a>
							</li>
							<li>
								<a
									class="rounded-full border border-transparent px-3 py-1 no-underline"
									href={alternatePath}
								>
									{otherLocale.toUpperCase()}
								</a>
							</li>
						</ul>
					</nav>
					<ThemeToggle
						label={m.theme_switch_label({}, { locale })}
						systemLabel={m.theme_system({}, { locale })}
						lightLabel={m.theme_light({}, { locale })}
						darkLabel={m.theme_dark({}, { locale })}
						useSystem={m.theme_use_system({}, { locale })}
						useLight={m.theme_use_light({}, { locale })}
						useDark={m.theme_use_dark({}, { locale })}
					/>
				</div>
			</div>
			{#if topNav}
				<div class="mt-5">
					{@render topNav()}
				</div>
			{/if}
		</header>

		<main class={mainClass}>
			{@render children()}
		</main>

		<footer class="border-t border-[var(--color-brand-line)]">
			<div class="mx-auto max-w-6xl px-6 py-8 sm:px-8 lg:px-12">
				<nav aria-label={m.nav_legal_label({}, { locale })}>
					<ul class="flex list-none flex-wrap gap-6 p-0 text-sm uppercase tracking-[0.2em]">
						{#each footerLinks as link}
							<li><a href={link.href}>{link.label}</a></li>
						{/each}
					</ul>
				</nav>
			</div>
		</footer>
	</div>
</div>
