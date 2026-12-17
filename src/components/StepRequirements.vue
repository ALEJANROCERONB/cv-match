<script setup lang="ts">
import { reactive } from 'vue'
import { CATEGORY_LABELS, saveCustomSkill } from '../logic/skills'
import { slugify } from '../logic/text'
import type { Importance, MatchResult, Requirement } from '../logic/types'

const requirements = defineModel<Requirement[]>({ required: true })
defineProps<{ matches: MatchResult[] }>()
const emit = defineEmits<{ back: []; next: [] }>()

const form = reactive({ name: '', aliases: '', importance: 'obligatorio' as Importance, save: true })

function remove(id: string) {
  requirements.value = requirements.value.filter((r) => r.id !== id)
}

function addManual() {
  const name = form.name.trim()
  if (!name) return
  const id = `custom-${slugify(name)}`
  if (requirements.value.some((r) => r.id === id)) return
  const skill = {
    id,
    label: name,
    category: 'otro' as const,
    aliases: [name, ...form.aliases.split(',').map((a) => a.trim()).filter(Boolean)],
  }
  if (form.save) saveCustomSkill(skill)
  requirements.value = [
    ...requirements.value,
    { id, skill, importance: form.importance, context: 'Añadido a mano', manual: true },
  ]
  form.name = ''
  form.aliases = ''
}
</script>

<template>
  <section class="card">
    <div class="card-head">
      <div>
        <h2>2. Requisitos detectados</h2>
        <p class="muted">
          Revisa lo que encontré en la oferta. Puedes cambiar la importancia, los años, quitar requisitos o añadir los que
          falten.
        </p>
      </div>
    </div>

    <p v-if="!matches.length" class="empty">
      No detecté requisitos conocidos en la oferta. Añádelos a mano abajo: se guardarán en tu diccionario para la próxima vez.
    </p>

    <ul class="req-list">
      <li v-for="(m, i) in matches" :key="m.requirement.id" class="req">
        <div class="req-main">
          <span :class="['badge', m.foundInCv ? 'ok' : 'no']">{{ m.foundInCv ? '✓ En tu CV' : '✗ No aparece' }}</span>
          <div>
            <strong>{{ m.requirement.skill.label }}</strong>
            <span class="tag">{{ CATEGORY_LABELS[m.requirement.skill.category] }}</span>
            <p class="context">«{{ m.requirement.context }}»</p>
            <p v-if="m.evidence" class="evidence">CV: {{ m.evidence }}</p>
          </div>
        </div>
        <div class="req-controls">
          <select v-model="requirements[i].importance" :aria-label="`Importancia de ${m.requirement.skill.label}`">
            <option value="obligatorio">Obligatorio</option>
            <option value="deseable">Deseable</option>
          </select>
          <label class="years">
            <input
              v-model.number="requirements[i].years"
              type="number"
              min="0"
              max="30"
              placeholder="–"
              :aria-label="`Años pedidos para ${m.requirement.skill.label}`"
            />
            años
          </label>
          <button class="icon-btn" type="button" :title="`Quitar ${m.requirement.skill.label}`" @click="remove(m.requirement.id)">
            ✕
          </button>
        </div>
      </li>
    </ul>

    <form class="add-form" @submit.prevent="addManual">
      <h3>Añadir requisito que no se detectó</h3>
      <div class="add-row">
        <input v-model="form.name" placeholder="Nombre (ej. Storybook)" aria-label="Nombre del requisito" />
        <input v-model="form.aliases" placeholder="Sinónimos separados por comas (opcional)" aria-label="Sinónimos" />
        <select v-model="form.importance" aria-label="Importancia">
          <option value="obligatorio">Obligatorio</option>
          <option value="deseable">Deseable</option>
        </select>
        <button class="btn" type="submit" :disabled="!form.name.trim()">Añadir</button>
      </div>
      <label class="check"><input v-model="form.save" type="checkbox" /> Guardar en mi diccionario para próximas ofertas</label>
    </form>

    <div class="actions">
      <button class="btn ghost" type="button" @click="emit('back')">← Volver</button>
      <button class="btn primary" type="button" :disabled="!matches.length" @click="emit('next')">Continuar a las preguntas →</button>
    </div>
  </section>
</template>
