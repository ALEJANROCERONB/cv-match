<script setup lang="ts">
import { reactive } from 'vue'
import { useText } from '../i18n/useText'
import { saveCustomSkill } from '../logic/skills'
import { slugify } from '../logic/text'
import type { Importance, MatchResult, Requirement } from '../logic/types'

const requirements = defineModel<Requirement[]>({ required: true })
defineProps<{ matches: MatchResult[] }>()
const emit = defineEmits<{ back: []; next: [] }>()
const { t, label } = useText()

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
  requirements.value = [...requirements.value, { id, skill, importance: form.importance, context: '', manual: true }]
  form.name = ''
  form.aliases = ''
}
</script>

<template>
  <section class="card">
    <div class="card-head">
      <div>
        <h2>{{ t('req.title') }}</h2>
        <p class="muted">{{ t('req.intro') }}</p>
      </div>
    </div>

    <p v-if="!matches.length" class="empty">{{ t('req.empty') }}</p>

    <ul class="req-list">
      <li v-for="(m, i) in matches" :key="m.requirement.id" class="req">
        <div class="req-main">
          <span :class="['badge', m.foundInCv ? 'ok' : 'no']">{{ m.foundInCv ? t('req.inCv') : t('req.notInCv') }}</span>
          <div>
            <strong>{{ label(m.requirement.skill) }}</strong>
            <span class="tag">{{ t(`category.${m.requirement.skill.category}`) }}</span>
            <p class="context">{{ m.requirement.manual ? t('req.manual') : `«${m.requirement.context}»` }}</p>
            <p v-if="m.cvYears" class="evidence">{{ t('req.cvYears', { n: m.cvYears }) }}</p>
            <p v-else-if="m.evidence" class="evidence">{{ t('req.cvPrefix') }} {{ m.evidence }}</p>
          </div>
        </div>
        <div class="req-controls">
          <select v-model="requirements[i].importance" :aria-label="t('req.importanceOf', { skill: label(m.requirement.skill) })">
            <option value="obligatorio">{{ t('importance.obligatorio') }}</option>
            <option value="deseable">{{ t('importance.deseable') }}</option>
          </select>
          <label class="years">
            <input
              v-model.number="requirements[i].years"
              type="number"
              min="0"
              max="30"
              placeholder="–"
              :aria-label="t('req.yearsFor', { skill: label(m.requirement.skill) })"
            />
            {{ t('req.yearsUnit') }}
          </label>
          <button
            class="icon-btn"
            type="button"
            :title="t('req.remove', { skill: label(m.requirement.skill) })"
            :aria-label="t('req.remove', { skill: label(m.requirement.skill) })"
            @click="remove(m.requirement.id)"
          >
            ✕
          </button>
        </div>
      </li>
    </ul>

    <form class="add-form" @submit.prevent="addManual">
      <h3>{{ t('req.addTitle') }}</h3>
      <div class="add-row">
        <input v-model="form.name" :placeholder="t('req.namePlaceholder')" :aria-label="t('req.namePlaceholder')" />
        <input v-model="form.aliases" :placeholder="t('req.aliasesPlaceholder')" :aria-label="t('req.aliasesPlaceholder')" />
        <select v-model="form.importance" :aria-label="t('result.colImportance')">
          <option value="obligatorio">{{ t('importance.obligatorio') }}</option>
          <option value="deseable">{{ t('importance.deseable') }}</option>
        </select>
        <button class="btn" type="submit" :disabled="!form.name.trim()">{{ t('req.add') }}</button>
      </div>
      <label class="check"><input v-model="form.save" type="checkbox" /> {{ t('req.save') }}</label>
    </form>

    <div class="actions">
      <button class="btn ghost" type="button" @click="emit('back')">{{ t('common.back') }}</button>
      <button class="btn primary" type="button" :disabled="!matches.length" @click="emit('next')">{{ t('req.next') }}</button>
    </div>
  </section>
</template>
