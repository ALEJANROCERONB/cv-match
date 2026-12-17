<script setup lang="ts">
import { computed } from 'vue'
import { useText } from '../i18n/useText'
import { buildAdvice, verdict } from '../logic/scoring'
import type { ScoreSummary } from '../logic/types'
import ScoreRing from './ScoreRing.vue'

const props = defineProps<{ summary: ScoreSummary }>()
const emit = defineEmits<{ back: []; restart: [] }>()
const { t, label, locale } = useText()

const tone = computed(() => verdict(props.summary.percent))
const advice = computed(() => buildAdvice(props.summary))
const sorted = computed(() =>
  [...props.summary.items].sort(
    (a, b) =>
      b.weight - a.weight ||
      b.score - a.score ||
      label(a.match.requirement.skill).localeCompare(label(b.match.requirement.skill), locale.value),
  ),
)

function source(answered: boolean, found: boolean): string {
  if (answered) return t('result.source.answer')
  return found ? t('result.source.cv') : t('result.source.none')
}
</script>

<template>
  <section class="card">
    <h2>{{ t('result.title') }}</h2>

    <div class="result-hero">
      <ScoreRing :percent="summary.percent" :tone="tone" />
      <div>
        <h3 :class="['verdict', tone]">{{ t(`verdict.${tone}.title`) }}</h3>
        <p>{{ t(`verdict.${tone}.text`) }}</p>
        <p class="muted">
          {{ t('result.cvOnly') }} <b>{{ summary.cvOnlyPercent }}%</b> · {{ t('result.withAnswers') }}
          <b>{{ summary.percent }}%</b>
        </p>
      </div>
    </div>

    <div v-if="advice.length" class="advice">
      <h3>{{ t('result.advice') }}</h3>
      <ul>
        <li v-for="(a, i) in advice" :key="i" :class="a.kind">
          {{ a.params?.n ? t(a.key, { n: a.params.n }, a.params.n) : t(a.key, { skill: a.skill ? label(a.skill) : '' }) }}
        </li>
      </ul>
    </div>

    <h3>{{ t('result.detail') }}</h3>
    <div class="table-wrap">
      <table class="breakdown">
        <thead>
          <tr>
            <th>{{ t('result.colRequirement') }}</th>
            <th>{{ t('result.colImportance') }}</th>
            <th>{{ t('result.colSource') }}</th>
            <th class="num">{{ t('result.colScore') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="it in sorted" :key="it.match.requirement.id">
            <td>
              {{ label(it.match.requirement.skill) }}
              <small v-if="it.match.requirement.years" class="muted">
                · {{ t('common.yearsCount', it.match.requirement.years) }}</small
              >
              <small v-if="it.match.requirement.level" class="muted">
                · {{ t('result.level', { level: it.match.requirement.level }) }}</small
              >
            </td>
            <td>
              <span :class="['pill', it.match.requirement.importance]">{{ t(`importance.${it.match.requirement.importance}`) }}</span>
            </td>
            <td class="muted">{{ source(it.answered, it.match.foundInCv) }}</td>
            <td class="num">
              <div class="bar" :aria-label="`${Math.round(it.score * 100)}%`">
                <span :style="{ width: `${it.score * 100}%` }" :class="it.score >= 0.7 ? 'good' : it.score >= 0.4 ? 'warn' : 'bad'" />
              </div>
              {{ Math.round(it.score * 100) }}%
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="formula muted">{{ t('result.formula') }}</p>

    <div class="actions">
      <button class="btn ghost" type="button" @click="emit('back')">{{ t('result.changeAnswers') }}</button>
      <button class="btn primary" type="button" @click="emit('restart')">{{ t('result.restart') }}</button>
    </div>
  </section>
</template>
