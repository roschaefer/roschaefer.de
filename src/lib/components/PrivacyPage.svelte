<script lang="ts">
import ContactLinks from "#lib/components/ContactLinks.svelte";
import PageShell from "#lib/components/PageShell.svelte";
import { openGraphLocales, otherLocale } from "#lib/config/locales.ts";
import { siteImage, siteName, siteUrl } from "#lib/config/site.ts";
import type { Locale } from "#lib/i18n.ts";
import * as m from "#lib/paraglide/messages.js";
import { markUsed } from "#lib/utils/mark-used.ts";
import { imprint } from "#routes/[lang=lang]/[slug=imprint]/slugs.ts";
import { privacy } from "#routes/[lang=lang]/[slug=privacy]/slugs.ts";

interface Props {
	locale: Locale;
}

const { locale }: Props = $props();
const path = $derived(privacy.path(locale));
const alternatePath = $derived(privacy.path(otherLocale(locale)));
const pageUrl = $derived(`${siteUrl}${path}`);
const alternateUrl = $derived(`${siteUrl}${alternatePath}`);
const ogLocale = $derived(openGraphLocales[locale]);
const imprintPath = $derived(imprint.path(locale));
markUsed(() => [
	imprint,
	privacy,
	siteImage,
	siteName,
	siteUrl,
	m,
	pageUrl,
	alternateUrl,
	ogLocale,
	imprintPath,
	PageShell,
	ContactLinks,
]);
</script>

<svelte:head>
	<title>{m.privacy_page_title({}, { locale })}</title>
	<meta name="description" content={m.privacy_page_description({}, { locale })} />
	<link rel="canonical" href={pageUrl} />
	<link rel="alternate" hreflang={locale} href={pageUrl} />
	<link rel="alternate" hreflang={otherLocale(locale)} href={alternateUrl} />
	<link rel="alternate" hreflang="x-default" href={`${siteUrl}${privacy.path("de")}`} />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={m.privacy_page_title({}, { locale })} />
	<meta property="og:description" content={m.privacy_page_description({}, { locale })} />
	<meta property="og:url" content={pageUrl} />
	<meta property="og:image" content={siteImage} />
	<meta property="og:locale" content={ogLocale} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={m.privacy_page_title({}, { locale })} />
	<meta name="twitter:description" content={m.privacy_page_description({}, { locale })} />
	<meta name="twitter:image" content={siteImage} />
</svelte:head>

<PageShell
	locale={locale}
	homeHref={`/${locale}/`}
	homeLabel="Robert Schäfer"
	currentPath={path}
	alternatePath={alternatePath}
	footerLinks={[
		{ href: `/${locale}/`, label: m.nav_cv({}, { locale }) },
		{ href: imprintPath, label: m.nav_imprint({}, { locale }) },
	]}
	mainClass="mx-auto max-w-3xl px-6 pb-12 pt-10 sm:px-8"
>
	{#snippet topNav()}
		<nav aria-label={m.nav_site_label({}, { locale })}>
			<ul class="flex list-none flex-wrap gap-6 p-0 text-sm uppercase tracking-[0.22em]">
				<li><a href={`/${locale}/#projects`}>{m.nav_projects({}, { locale })}</a></li>
				<li><a href={`/${locale}/#experience`}>{m.nav_experience({}, { locale })}</a></li>
				<li><a href={`/${locale}/#contact`}>{m.nav_contact({}, { locale })}</a></li>
			</ul>
		</nav>
	{/snippet}

	{#snippet children()}
		<header class="mb-8 space-y-3">
			<p class="text-sm font-semibold uppercase tracking-[0.34em] text-[var(--color-brand-cyan)]">
				{m.privacy_kicker({}, { locale })}
			</p>
			<h1 class="hero-heading theme-heading">{m.privacy_title({}, { locale })}</h1>
			<p>{m.privacy_intro({}, { locale })}</p>
		</header>

		<section class="space-y-6">
			<article class="space-y-3">
				<h2 class="theme-heading">{m.privacy_controller({}, { locale })}</h2>
				<address class="not-italic">
					Robert Schäfer
					<br />
					Unterdorfstrasse 5
					<br />
					53797 Lohmar
					<br />
					{locale === "de" ? "Deutschland" : "Germany"}
				</address>
				<ContactLinks locale={locale} />
			</article>

			<article class="space-y-3">
				<h2 class="theme-heading">{m.privacy_hosting_title({}, { locale })}</h2>
				<p>{m.privacy_hosting_body({}, { locale })}</p>
			</article>

			<article class="space-y-3">
				<h2 class="theme-heading">{m.privacy_analytics_title({}, { locale })}</h2>
				<p>{m.privacy_analytics_body({}, { locale })}</p>
			</article>

			<article class="space-y-3">
				<h2 class="theme-heading">{m.privacy_contact_title({}, { locale })}</h2>
				<p>{m.privacy_contact_body({}, { locale })}</p>
			</article>

			<article class="space-y-3">
				<h2 class="theme-heading">{m.privacy_external_title({}, { locale })}</h2>
				<p>{m.privacy_external_body({}, { locale })}</p>
			</article>
		</section>
	{/snippet}
</PageShell>
