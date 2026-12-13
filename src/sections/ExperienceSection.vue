<script lang="ts" setup>
import { useI18n } from "vue-i18n";
import { PORTFOLIO, experienceText } from "../lib/portfolio";
import { formatPeriod } from "../lib/period";
import RevealOnScroll from "../components/RevealOnScroll.vue";
import TechIcon from "../components/TechIcon.vue";
import TechHomeLink from "../components/TechHomeLink.vue";

const { t, locale } = useI18n();
</script>

<template>
	<section class="border-b border-border px-12 py-16 @max-[440px]:px-4 @max-[820px]:px-6">
		<div class="mb-6 font-mono text-xs font-medium leading-none text-dim">
			<span class="text-gold">02</span> &nbsp;/&nbsp; experience.md
		</div>
		<RevealOnScroll>
			<h2 class="m-0 text-[36px] font-bold leading-snug text-fg">{{ t("experience.title") }}</h2>
		</RevealOnScroll>

		<div class="mt-8 flex flex-col gap-px overflow-hidden rounded-md border border-border p-0">
			<RevealOnScroll v-for="(item, i) in PORTFOLIO.experience" :key="item.id" :delay="i * 60">
				<div
					class="grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 bg-panel py-6 pl-7 pr-9 @max-[640px]:grid-cols-1 @max-[640px]:pr-7"
					:class="i < PORTFOLIO.experience.length - 1 ? 'border-b border-border' : ''"
				>
					<div class="min-w-0">
						<div
							class="mb-1 flex flex-wrap items-baseline gap-2.5 text-[22px] font-semibold leading-snug text-fg @max-[640px]:text-[17px]"
						>
							<span>{{ t(experienceText(item, "role")) }}</span>
							<span
								v-if="item.current"
								class="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase leading-none tracking-wider text-tag-daily"
							>
								<span class="h-[5px] w-[5px] rounded-full bg-tag-daily" />
								{{ t("experience.current") }}
							</span>
						</div>
						<div class="mb-2 font-mono text-xs font-medium leading-snug text-dim">
							<span class="text-gold">{{ t(experienceText(item, "company")) }}</span>
							· {{ t(experienceText(item, "location")) }} · {{ t(`experience.kind.${item.kind}`) }}
						</div>
						<p class="m-0 text-[15px] font-normal leading-snug text-fg/85">
							{{ t(experienceText(item, "description")) }}
						</p>
						<div v-if="item.stack.length" class="mt-3 flex flex-wrap items-center gap-1.5">
							<TechHomeLink
								v-for="s in item.stack"
								:key="s"
								:name="s"
								:title="s"
								:aria-label="s"
								class="inline-flex no-underline"
							>
								<TechIcon :name="s" :size="22" />
							</TechHomeLink>
						</div>
					</div>
					<span
						class="whitespace-nowrap font-mono text-[13px] font-medium leading-snug text-dim @max-[640px]:row-start-1"
					>
						{{ formatPeriod(item.start, item.end, locale, t("experience.present")) }}
					</span>
				</div>
			</RevealOnScroll>
		</div>
	</section>
</template>
