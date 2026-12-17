<script setup lang="ts">
import { ref } from 'vue'
import { useText } from '../i18n/useText'
import { extractTextFromFile, FileReadError } from '../logic/fileReader'
import { SAMPLES } from '../logic/sample'

const cvText = defineModel<string>('cvText', { required: true })
const jobText = defineModel<string>('jobText', { required: true })
const emit = defineEmits<{ analyze: [] }>()
const { t, locale } = useText()

const loading = ref(false)
/** Clave de i18n del error, para que cambie con el idioma. */
const errorKey = ref('')
const fileName = ref('')

async function onFile(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  errorKey.value = ''
  loading.value = true
  fileName.value = file.name
  try {
    cvText.value = await extractTextFromFile(file)
  } catch (e) {
    errorKey.value = e instanceof FileReadError ? e.key : 'input.errors.generic'
  } finally {
    loading.value = false
  }
}

function loadSample() {
  const sample = locale.value === 'en' ? SAMPLES.en : SAMPLES.es
  cvText.value = sample.cv
  jobText.value = sample.job
  fileName.value = ''
  errorKey.value = ''
}
</script>

<template>
  <section class="card">
    <div class="card-head">
      <div>
        <h2>{{ t('input.title') }}</h2>
        <p class="muted">{{ t('input.privacy') }}</p>
      </div>
      <button class="btn ghost" type="button" @click="loadSample">{{ t('input.loadSample') }}</button>
    </div>

    <div class="two-cols">
      <div class="field">
        <label for="cv-text">{{ t('input.cvLabel') }}</label>
        <label class="file-drop">
          <input type="file" accept=".pdf,.docx,.txt,.md" @change="onFile" />
          <span v-if="loading">{{ t('input.reading') }}</span>
          <span v-else-if="fileName">📄 {{ fileName }} · <u>{{ t('input.change') }}</u></span>
          <span v-else>{{ t('input.uploadHint') }}</span>
        </label>
        <p v-if="errorKey" class="error">{{ t(errorKey) }}</p>
        <textarea id="cv-text" v-model="cvText" rows="14" :placeholder="t('input.cvPlaceholder')" />
      </div>

      <div class="field">
        <label for="job-text">{{ t('input.jobLabel') }}</label>
        <p class="hint">{{ t('input.jobHint') }}</p>
        <textarea id="job-text" v-model="jobText" rows="16" :placeholder="t('input.jobPlaceholder')" />
      </div>
    </div>

    <div class="actions">
      <button class="btn primary" type="button" :disabled="!cvText.trim() || !jobText.trim() || loading" @click="emit('analyze')">
        {{ t('input.analyze') }}
      </button>
    </div>
  </section>
</template>
