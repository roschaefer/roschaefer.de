<script lang="ts">
import ContactLinks from "#lib/components/ContactLinks.svelte";
import PageShell from "#lib/components/PageShell.svelte";
import { openGraphLocales, otherLocale } from "#lib/config/locales.ts";
import { siteImage, siteName, siteUrl } from "#lib/config/site.ts";
import * as m from "#lib/paraglide/messages.js";
import { getLocale } from "#lib/paraglide/runtime.js";
import { imprint } from "#routes/[lang=lang]/[slug=imprint]/slugs.ts";
import { privacy } from "#routes/[lang=lang]/[slug=privacy]/slugs.ts";
import { redactedClient } from "#routes/[lang=lang]/[slug=redactedClient]/slugs.ts";

const locale = $derived(getLocale());
const path = $derived(redactedClient.path(locale));
const alternatePath = $derived(redactedClient.path(otherLocale(locale)));
const pageUrl = $derived(`${siteUrl}${path}`);
const alternateUrl = $derived(`${siteUrl}${alternatePath}`);
const ogLocale = $derived(openGraphLocales[locale]);
const imprintPath = $derived(imprint.path(locale));
const privacyPath = $derived(privacy.path(locale));
</script>

<svelte:head>
	<title>{m.redacted_page_title()}</title>
	<meta name="description" content={m.redacted_page_description()} />
	<meta name="robots" content="noindex" />
	<link rel="canonical" href={pageUrl} />
	<link rel="alternate" hreflang={locale} href={pageUrl} />
	<link rel="alternate" hreflang={otherLocale(locale)} href={alternateUrl} />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={m.redacted_page_title()} />
	<meta property="og:description" content={m.redacted_page_description()} />
	<meta property="og:url" content={pageUrl} />
	<meta property="og:image" content={siteImage} />
	<meta property="og:locale" content={ogLocale} />
</svelte:head>

<PageShell
	homeHref={`/${locale}/`}
	homeLabel="Robert Schäfer"
	currentPath={path}
	alternatePath={alternatePath}
	footerLinks={[
		{ href: `/${locale}/`, label: m.nav_cv() },
		{ href: imprintPath, label: m.nav_imprint() },
		{ href: privacyPath, label: m.nav_privacy() },
	]}
	mainClass="mx-auto max-w-3xl px-6 pb-12 pt-10 sm:px-8"
>
	{#snippet children()}
		<header class="mb-8 space-y-3">
			<p class="text-sm font-semibold uppercase tracking-[0.34em] text-[var(--color-brand-cyan)]">
				{m.redacted_kicker()}
			</p>
			<h1 class="theme-heading">{m.redacted_title()}</h1>
			<p>{m.redacted_intro()}</p>
		</header>

		<section class="space-y-4">
			<ContactLinks />
		</section>
	{/snippet}
</PageShell>
