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

const STEPS = ['CV y oferta', 'Requisitos', 'Preguntas', 'Resultado'] as const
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
    <h1><span class="logo">◎</span> CV Match</h1>
    <p>Compara tu CV con una oferta de trabajo y descubre tu porcentaje de compatibilidad.</p>
  </header>

  <nav class="stepper" aria-label="Pasos">
    <button
      v-for="(label, i) in STEPS"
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

  <footer class="app-footer">Funciona sin IA y sin servidor: diccionario de habilidades + reglas.</footer>
</template>
