<script setup lang="ts">
import { computed, ref } from 'vue'
import StepInput from './components/StepInput.vue'
import StepQuestions from './components/StepQuestions.vue'
import StepRequirements from './components/StepRequirements.vue'
import StepResult from './components/StepResult.vue'
import { estimateExperienceYears } from './logic/cvParser'
import { parseJob } from './logic/jobParser'
import { matchRequirements } from './logic/matcher'
import { buildQuestions } from './logic/questions'
import { computeScore } from './logic/scoring'
import { getAllSkills } from './logic/skills'
import type { Answers, Requirement } from './logic/types'
import { LOCALES, setLocale, type Locale } from './i18n'
import { useText } from './i18n/useText'

const { t, locale } = useText()
const steps = computed(() => [0, 1, 2, 3].map((i) => t(`steps[${i}]`)))
const step = ref(0)

const cvText = ref('')
const jobText = ref('')
const requirements = ref<Requirement[]>([])
const answers = ref<Answers>({})

const cvYears = computed(() => estimateExperienceYears(cvText.value))
const matches = computed(() => matchRequirements(requirements.value, cvText.value, cvYears.value))
const questions = computed(() => buildQuestions(matches.value))
const summary = computed(() => computeScore(matches.value, questions.value, answers.value))

function analyze() {
  requirements.value = parseJob(jobText.value, getAllSkills())
  answers.value = {}
  go(1)
}

function restart() {
  jobText.value = ''
  requirements.value = []
  answers.value = {}
  go(0)
}

function go(n: number) {
  step.value = n
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function canOpen(i: number): boolean {
  return i === 0 || requirements.value.length > 0
}
</script>

<template>
  <header class="app-header">
    <div class="lang-switch" role="group" :aria-label="t('app.language')">
      <button
        v-for="l in LOCALES"
        :key="l"
        type="button"
        :class="{ active: locale === l }"
        :aria-pressed="locale === l"
        @click="setLocale(l as Locale)"
      >
        {{ l.toUpperCase() }}
      </button>
    </div>
    <h1><span class="logo">◎</span> {{ t('app.title') }}</h1>
    <p>{{ t('app.subtitle') }}</p>
  </header>

  <nav class="stepper" :aria-label="t('stepsLabel')">
    <button
      v-for="(label, i) in steps"
      :key="label"
      type="button"
      :class="['step', { active: step === i, done: step > i }]"
      :disabled="!canOpen(i)"
      :aria-current="step === i ? 'step' : undefined"
      @click="go(i)"
    >
      <span class="step-num">{{ step > i ? '✓' : i + 1 }}</span>
      {{ label }}
    </button>
  </nav>

  <main>
    <StepInput v-if="step === 0" v-model:cv-text="cvText" v-model:job-text="jobText" @analyze="analyze" />
    <StepRequirements v-else-if="step === 1" v-model="requirements" :matches="matches" @back="go(0)" @next="go(2)" />
    <StepQuestions
      v-else-if="step === 2"
      :answers="answers"
      :questions="questions"
      :percent="summary.percent"
      @answer="(id, i) => (answers = { ...answers, [id]: i })"
      @back="go(1)"
      @next="go(3)"
    />
    <StepResult v-else :summary="summary" @back="go(2)" @restart="restart" />
  </main>

  <footer class="app-footer">{{ t('app.footer') }}</footer>
</template>
