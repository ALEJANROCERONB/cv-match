// Datos ficticios para probar la app sin subir un CV real, en español e inglés.

const CV_ES = `Laura Gómez
Desarrolladora Frontend

Perfil
Desarrolladora web con experiencia creando interfaces con Vue.js y JavaScript. Me gusta el trabajo en equipo y aprender tecnologías nuevas.

Experiencia
Desarrolladora Frontend — Tiendas Nube S.L.
mar 2022 - actualidad
- Desarrollo de un panel de administración con Vue 3, TypeScript y Pinia.
- Consumo de APIs REST y maquetación responsive con Tailwind CSS.
- Control de versiones con Git y GitHub, revisión de código entre compañeros.

Desarrolladora Web Junior — Agencia Pixel
2020 - 2022
- Webs corporativas con HTML, CSS, JavaScript y WordPress.
- Trato directo con clientes para recoger requisitos.

Formación
Técnico Superior en Desarrollo de Aplicaciones Web (DAW)

Proyectos personales
- App de tareas con Node.js, Express y MongoDB.

Idiomas
Español nativo. Inglés intermedio (B1).`

const JOB_ES = `Desarrollador/a Frontend Vue — Remoto

Buscamos una persona para unirse a nuestro equipo de producto.

Requisitos:
- Experiencia mínima de 3 años en desarrollo frontend.
- 2 años de experiencia con Vue.js.
- Dominio de JavaScript y TypeScript.
- Experiencia consumiendo APIs REST.
- Manejo de Git.
- Inglés B2 para comunicación con el equipo internacional.
- Buena comunicación y trabajo en equipo.

Se valorará:
- Experiencia con tests unitarios (Vitest o Jest).
- Conocimientos de Docker.
- Haber trabajado con metodologías ágiles (Scrum).
- Accesibilidad web.

Ofrecemos:
- Contrato indefinido y 100% remoto.
- Formación en AWS a cargo de la empresa.`

const CV_EN = `Daniel Price
Frontend Developer

Summary
Frontend developer building web interfaces with React and JavaScript. Collaborative, curious and focused on clean code.

Experience
Frontend Developer — Northwind Apps
Jan 2021 - Present
- Built a customer dashboard with React, TypeScript and Redux.
- Integrated REST APIs and wrote unit tests with Jest.
- Version control with Git; participated in code reviews.

Web Developer Intern — Bright Studio
Jun 2020 - Dec 2020
- Landing pages with HTML, CSS and JavaScript.

Education
BSc in Computer Science

Languages
English (native). Spanish (conversational).`

const JOB_EN = `Senior Frontend Engineer (React) — Remote

About us
We are a fast-growing fintech with offices in Berlin and Madrid.

Requirements:
- 5+ years of experience in frontend development.
- 3+ years of experience with React.
- Strong TypeScript skills.
- Experience with REST APIs and GraphQL.
- Fluent Spanish to work with our Madrid team.
- Excellent communication skills.

Nice to have:
- Experience with Next.js.
- Docker and CI/CD pipelines.
- Accessibility (WCAG) knowledge.

What we offer:
- Fully remote, flexible hours.
- Learning budget for AWS certifications.`

export const SAMPLES = {
  es: { cv: CV_ES, job: JOB_ES },
  en: { cv: CV_EN, job: JOB_EN },
} as const
