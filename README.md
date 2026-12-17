# CV Match

App web (Vue 3 + Vite + TypeScript) que compara tu CV con una oferta de trabajo, hace preguntas sobre lo que el CV no deja claro y calcula un porcentaje de compatibilidad.

**Sin IA y sin servidor**: todo se procesa en el navegador con un diccionario de habilidades y reglas.

**Español e inglés**: la interfaz se puede cambiar de idioma (ES / EN) y analiza CV y ofertas escritos en cualquiera de los dos.

> **EN** — Web app (Vue 3 + Vite + TypeScript) that compares your CV with a job offer, asks about anything your CV doesn't make clear and calculates a match percentage. No AI, no server: everything runs in the browser. Available in English and Spanish, and it analyzes CVs and job offers written in either language.

## Uso

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # comprueba tipos y genera dist/
```

## Cómo funciona

1. **CV y oferta**: subes el CV (PDF, DOCX o TXT) y pegas la oferta.
2. **Requisitos**: se buscan en la oferta las habilidades del diccionario. Se marcan como *obligatorias* o *deseables* según la sección («Requisitos», «Se valorará»…) y se detectan años y nivel de idioma. Las secciones tipo «Ofrecemos» se ignoran. Puedes editarlo todo y añadir requisitos a mano.
3. **Preguntas**: solo sobre lo que falta o no está claro (habilidad ausente, años pedidos, nivel de idioma, experiencia total).
4. **Resultado**: `% = puntos obtenidos / puntos posibles`. Los obligatorios valen 2 y los deseables 1, multiplicados por su cumplimiento (0–1).

## Estructura

```
src/logic/        TypeScript puro, sin dependencia de Vue
  skills.ts       diccionario de habilidades y sinónimos ES/EN (amplíalo aquí)
  jobParser.ts    detecta requisitos en la oferta
  cvParser.ts     estima los años de experiencia del CV
  matcher.ts      compara requisitos con el CV
  questions.ts    genera las preguntas
  scoring.ts      calcula el porcentaje y las recomendaciones
  fileReader.ts   lee PDF (pdfjs-dist) y DOCX (mammoth)
src/components/   un componente por paso
src/i18n/         traducciones (es.ts, en.ts) con vue-i18n
```
