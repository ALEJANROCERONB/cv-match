<script setup lang="ts">
import type { Answers, Question } from '../logic/types'

defineProps<{ questions: Question[]; percent: number; answers: Answers }>()
const emit = defineEmits<{ back: []; next: []; answer: [id: string, index: number] }>()
</script>

<template>
  <section class="card">
    <div class="card-head">
      <div>
        <h2>3. Preguntas</h2>
        <p class="muted">Solo pregunto por lo que tu CV no deja claro. Sé honesto/a: el resultado es para ti.</p>
      </div>
      <div class="live-score" aria-live="polite">
        <span>{{ percent }}%</span>
        <small>compatibilidad actual</small>
      </div>
    </div>

    <p v-if="!questions.length" class="empty">
      🎉 Tu CV ya cubre todos los requisitos detectados. No hace falta preguntarte nada.
    </p>

    <ol class="questions">
      <li v-for="q in questions" :key="q.id" class="question">
        <p class="q-text">{{ q.text }}</p>
        <div class="options" role="radiogroup" :aria-label="q.text">
          <button
            v-for="(opt, i) in q.options"
            :key="opt.label"
            type="button"
            role="radio"
            :aria-checked="answers[q.id] === i"
            :class="['option', { selected: answers[q.id] === i }]"
            @click="emit('answer', q.id, i)"
          >
            {{ opt.label }}
          </button>
        </div>
      </li>
    </ol>

    <div class="actions">
      <button class="btn ghost" type="button" @click="emit('back')">← Volver</button>
      <button class="btn primary" type="button" @click="emit('next')">Ver resultado →</button>
    </div>
  </section>
</template>
