<script setup lang="ts">
import { useText } from '../i18n/useText'
import type { Answers, Question } from '../logic/types'

defineProps<{ questions: Question[]; percent: number; answers: Answers }>()
const emit = defineEmits<{ back: []; next: []; answer: [id: string, index: number] }>()
const { t, msg } = useText()
</script>

<template>
  <section class="card">
    <div class="card-head">
      <div>
        <h2>{{ t('questions.title') }}</h2>
        <p class="muted">{{ t('questions.intro') }}</p>
      </div>
      <div class="live-score" aria-live="polite">
        <span>{{ percent }}%</span>
        <small>{{ t('questions.liveScore') }}</small>
      </div>
    </div>

    <p v-if="!questions.length" class="empty">{{ t('questions.none') }}</p>

    <ol class="questions">
      <li v-for="q in questions" :key="q.id" class="question">
        <p class="q-text">{{ msg(q.text, q.skill) }}</p>
        <div class="options" role="radiogroup" :aria-label="msg(q.text, q.skill)">
          <button
            v-for="(opt, i) in q.options"
            :key="i"
            type="button"
            role="radio"
            :aria-checked="answers[q.id] === i"
            :class="['option', { selected: answers[q.id] === i }]"
            @click="emit('answer', q.id, i)"
          >
            {{ msg(opt.label) }}
          </button>
        </div>
      </li>
    </ol>

    <div class="actions">
      <button class="btn ghost" type="button" @click="emit('back')">{{ t('common.back') }}</button>
      <button class="btn primary" type="button" @click="emit('next')">{{ t('questions.next') }}</button>
    </div>
  </section>
</template>
