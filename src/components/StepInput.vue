<script setup lang="ts">
import { ref } from 'vue'
import { extractTextFromFile } from '../logic/fileReader'
import { SAMPLE_CV, SAMPLE_JOB } from '../logic/sample'

const cvText = defineModel<string>('cvText', { required: true })
const jobText = defineModel<string>('jobText', { required: true })
const emit = defineEmits<{ analyze: [] }>()

const loading = ref(false)
const error = ref('')
const fileName = ref('')

async function onFile(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return
  error.value = ''
  loading.value = true
  fileName.value = file.name
  try {
    cvText.value = await extractTextFromFile(file)
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'No se pudo leer el archivo.'
  } finally {
    loading.value = false
  }
}

function loadSample() {
  cvText.value = SAMPLE_CV
  jobText.value = SAMPLE_JOB
  fileName.value = ''
  error.value = ''
}
</script>

<template>
  <section class="card">
    <div class="card-head">
      <div>
        <h2>1. Tu CV y la oferta</h2>
        <p class="muted">Todo se procesa en tu navegador: tu CV no se envía a ningún servidor.</p>
      </div>
      <button class="btn ghost" type="button" @click="loadSample">Cargar ejemplo</button>
    </div>

    <div class="two-cols">
      <div class="field">
        <label for="cv-text">Tu CV</label>
        <label class="file-drop">
          <input type="file" accept=".pdf,.docx,.txt,.md" @change="onFile" />
          <span v-if="loading">Leyendo archivo…</span>
          <span v-else-if="fileName">📄 {{ fileName }} · <u>cambiar</u></span>
          <span v-else>Sube un <b>PDF</b>, <b>DOCX</b> o <b>TXT</b>, o pega el texto abajo</span>
        </label>
        <p v-if="error" class="error">{{ error }}</p>
        <textarea id="cv-text" v-model="cvText" rows="14" placeholder="Texto de tu CV…" />
      </div>

      <div class="field">
        <label for="job-text">La oferta de trabajo</label>
        <p class="hint">Copia la oferta completa, con los apartados de requisitos y «se valora».</p>
        <textarea id="job-text" v-model="jobText" rows="16" placeholder="Pega aquí la descripción del puesto…" />
      </div>
    </div>

    <div class="actions">
      <button class="btn primary" type="button" :disabled="!cvText.trim() || !jobText.trim() || loading" @click="emit('analyze')">
        Analizar requisitos →
      </button>
    </div>
  </section>
</template>
