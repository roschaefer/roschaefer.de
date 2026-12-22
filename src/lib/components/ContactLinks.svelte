<script lang="ts">
import { getResume } from "#lib/data/resume.ts";
import * as m from "#lib/paraglide/messages.js";
import { getLocale } from "#lib/paraglide/runtime.js";

const locale = $derived(getLocale());
const basics = $derived(getResume(locale).basics);
</script>

<ul class="flex flex-wrap gap-x-8 gap-y-2 list-none p-0">
	<li>
		{m.contact_email_label()}:
		<a
			class="print-url print-mailto"
			href={`mailto:${basics.email}`}
			data-print-label={basics.email}
		>
			{basics.email}
		</a>
	</li>
	{#if basics.signal}
		<li>
			{m.contact_signal_label()}:
			<a
				class="print-url"
				href={basics.signal}
				data-print-label={m.contact_signal_link_label()}
			>
				{m.contact_signal_link_label()}
			</a>
		</li>
	{/if}
</ul>
