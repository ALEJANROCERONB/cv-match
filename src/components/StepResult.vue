<script setup lang="ts">
import { computed } from 'vue'
import { buildAdvice, verdict } from '../logic/scoring'
import type { ScoreSummary } from '../logic/types'
import ScoreRing from './ScoreRing.vue'

const props = defineProps<{ summary: ScoreSummary }>()
const emit = defineEmits<{ back: []; restart: [] }>()

const v = computed(() => verdict(props.summary.percent))
const advice = computed(() => buildAdvice(props.summary))
const sorted = computed(() =>
  [...props.summary.items].sort(
    (a, b) => b.weight - a.weight || b.score - a.score || a.match.requirement.skill.label.localeCompare(b.match.requirement.skill.label),
  ),
)

function source(answered: boolean, found: boolean): string {
  if (answered) return 'Tu respuesta'
  return found ? 'Tu CV' : 'Sin datos'
}
</script>

<template>
  <section class="card">
    <h2>4. Resultado</h2>

    <div class="result-hero">
      <ScoreRing :percent="summary.percent" :tone="v.tone" />
      <div>
        <h3 :class="['verdict', v.tone]">{{ v.title }}</h3>
        <p>{{ v.text }}</p>
        <p class="muted">
          Solo con el CV: <b>{{ summary.cvOnlyPercent }}%</b> · Con tus respuestas: <b>{{ summary.percent }}%</b>
        </p>
      </div>
    </div>

    <div v-if="advice.length" class="advice">
      <h3>Recomendaciones</h3>
      <ul>
        <li v-for="a in advice" :key="a.text" :class="a.kind">{{ a.text }}</li>
      </ul>
    </div>

    <h3>Detalle por requisito</h3>
    <div class="table-wrap">
      <table class="breakdown">
        <thead>
          <tr>
            <th>Requisito</th>
            <th>Importancia</th>
            <th>Origen</th>
            <th class="num">Cumplimiento</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="it in sorted" :key="it.match.requirement.id">
            <td>
              {{ it.match.requirement.skill.label }}
              <small v-if="it.match.requirement.years" class="muted"> · {{ it.match.requirement.years }} años</small>
              <small v-if="it.match.requirement.level" class="muted"> · nivel {{ it.match.requirement.level }}</small>
            </td>
            <td>
              <span :class="['pill', it.match.requirement.importance]">{{ it.match.requirement.importance }}</span>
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

    <p class="formula muted">
      Cómo se calcula: cada requisito obligatorio vale 2 puntos y cada deseable 1. Se multiplica por su cumplimiento (0–100%),
      según tu respuesta o, si no hubo pregunta, según tu CV. Porcentaje = puntos obtenidos / puntos posibles.
    </p>

    <div class="actions">
      <button class="btn ghost" type="button" @click="emit('back')">← Cambiar respuestas</button>
      <button class="btn primary" type="button" @click="emit('restart')">Analizar otra oferta</button>
    </div>
  </section>
</template>
