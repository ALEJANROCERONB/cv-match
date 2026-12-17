import type { Category, Skill } from './types'

/**
 * Diccionario de habilidades. Cada habilidad tiene sus sinónimos o formas
 * de escribirla. Se buscan como palabras completas, sin distinguir
 * mayúsculas ni tildes. Incluye sinónimos en español e inglés.
 * El 5.º argumento es el nombre en inglés, si cambia. Para añadir una nueva, agrégala aquí o desde la app
 * (las que añadas en la app se guardan en tu navegador).
 */
const s = (id: string, label: string, category: Category, aliases: string[], labelEn?: string): Skill => ({
  id,
  label,
  labelEn,
  category,
  aliases: [label, ...(labelEn ? [labelEn] : []), ...aliases],
})

export const BASE_SKILLS: Skill[] = [
  // Lenguajes
  // Sin el alias "js": «Vue.js» o «Node.js» se contarían como JavaScript.
  s('javascript', 'JavaScript', 'lenguaje', ['ecmascript', 'es6', 'vanilla js']),
  s('typescript', 'TypeScript', 'lenguaje', ['ts']),
  s('python', 'Python', 'lenguaje', []),
  s('java', 'Java', 'lenguaje', ['java se', 'java ee', 'jakarta ee']),
  s('csharp', 'C#', 'lenguaje', ['c sharp', 'csharp']),
  s('cpp', 'C++', 'lenguaje', ['cpp']),
  s('php', 'PHP', 'lenguaje', []),
  s('ruby', 'Ruby', 'lenguaje', []),
  // "Go" a secas daría falsos positivos en textos en inglés.
  s('go', 'Go (Golang)', 'lenguaje', ['golang']),
  s('kotlin', 'Kotlin', 'lenguaje', []),
  s('swift', 'Swift', 'lenguaje', []),
  s('rust', 'Rust', 'lenguaje', []),
  s('html', 'HTML', 'frontend', ['html5']),
  s('css', 'CSS', 'frontend', ['css3', 'sass', 'scss', 'less']),

  // Frontend
  s('react', 'React', 'frontend', ['reactjs', 'react js', 'react.js']),
  s('vue', 'Vue', 'frontend', ['vuejs', 'vue js', 'vue.js', 'vue 3', 'nuxt']),
  s('angular', 'Angular', 'frontend', ['angularjs']),
  s('svelte', 'Svelte', 'frontend', ['sveltekit']),
  s('nextjs', 'Next.js', 'frontend', ['nextjs', 'next js']),
  s('tailwind', 'Tailwind CSS', 'frontend', ['tailwind', 'tailwindcss']),
  s('bootstrap', 'Bootstrap', 'frontend', []),
  s('redux', 'Redux', 'frontend', ['zustand', 'pinia', 'vuex', 'ngrx']),
  s('responsive', 'Diseño responsive', 'frontend', ['responsive', 'mobile first'], 'Responsive design'),
  s('accesibilidad', 'Accesibilidad web', 'frontend', ['accesibilidad', 'a11y', 'wcag', 'accessibility'], 'Web accessibility'),
  s('react-native', 'React Native', 'frontend', ['reactnative']),
  s('flutter', 'Flutter', 'frontend', ['dart']),

  // Backend
  s('nodejs', 'Node.js', 'backend', ['node', 'nodejs', 'node js']),
  s('express', 'Express', 'backend', ['expressjs', 'express js']),
  s('nestjs', 'NestJS', 'backend', ['nest js']),
  s('django', 'Django', 'backend', []),
  s('flask', 'Flask', 'backend', ['fastapi']),
  s('spring', 'Spring Boot', 'backend', ['spring', 'springboot']),
  s('laravel', 'Laravel', 'backend', ['symfony']),
  s('dotnet', '.NET', 'backend', ['dotnet', '.net core', 'asp.net', 'net core']),
  s('api-rest', 'APIs REST', 'backend', ['api rest', 'apis rest', 'rest api', 'restful', 'api restful'], 'REST APIs'),
  s('graphql', 'GraphQL', 'backend', []),
  s('microservicios', 'Microservicios', 'backend', ['microservice'], 'Microservices'),
  s('websockets', 'WebSockets', 'backend', ['websocket', 'socket.io']),

  // Datos
  s('sql', 'SQL', 'datos', ['bases de datos relacionales', 'base de datos relacional', 'relational databases', 'relational database']),
  s('mysql', 'MySQL', 'datos', ['mariadb']),
  s('postgresql', 'PostgreSQL', 'datos', ['postgres']),
  s('mongodb', 'MongoDB', 'datos', ['mongo', 'mongoose']),
  s('redis', 'Redis', 'datos', []),
  s('sqlserver', 'SQL Server', 'datos', ['mssql', 't-sql']),
  s('oracle', 'Oracle', 'datos', ['pl/sql', 'plsql']),
  s('firebase', 'Firebase', 'datos', ['firestore', 'supabase']),
  s('orm', 'ORM', 'datos', ['prisma', 'typeorm', 'sequelize', 'hibernate', 'eloquent']),
  s('power-bi', 'Power BI', 'datos', ['powerbi', 'tableau']),
  s('excel', 'Excel', 'herramienta', ['microsoft excel', 'hojas de calculo', 'spreadsheets']),
  s('machine-learning', 'Machine Learning', 'datos', ['aprendizaje automatico', 'ml', 'scikit-learn', 'tensorflow', 'pytorch', 'deep learning']),
  s('pandas', 'Pandas', 'datos', ['numpy']),

  // DevOps / cloud
  s('git', 'Git', 'devops', ['github', 'gitlab', 'bitbucket', 'control de versiones', 'version control']),
  s('docker', 'Docker', 'devops', ['contenedores', 'containers', 'docker compose']),
  s('kubernetes', 'Kubernetes', 'devops', ['k8s']),
  s('aws', 'AWS', 'devops', ['amazon web services', 'ec2', 's3', 'lambda']),
  s('azure', 'Azure', 'devops', ['microsoft azure']),
  s('gcp', 'Google Cloud', 'devops', ['gcp', 'google cloud platform']),
  s('ci-cd', 'CI/CD', 'devops', ['ci cd', 'integracion continua', 'despliegue continuo', 'continuous integration', 'continuous delivery', 'continuous deployment', 'github actions', 'gitlab ci', 'jenkins']),
  s('linux', 'Linux', 'devops', ['ubuntu', 'bash', 'shell scripting']),
  s('terraform', 'Terraform', 'devops', ['infraestructura como codigo', 'infrastructure as code', 'iac']),

  // Testing y herramientas
  s('testing', 'Testing', 'herramienta', ['tests unitarios', 'pruebas unitarias', 'unit testing', 'unit tests', 'automated tests', 'automated testing', 'tdd', 'jest', 'vitest', 'junit', 'pytest']),
  s('e2e', 'Tests end-to-end', 'herramienta', ['e2e', 'end to end', 'cypress', 'playwright', 'selenium'], 'End-to-end tests'),
  s('figma', 'Figma', 'herramienta', ['adobe xd']),
  s('jira', 'Jira', 'herramienta', ['confluence', 'trello']),
  s('webpack', 'Vite / Webpack', 'herramienta', ['webpack', 'vite']),
  s('seo', 'SEO', 'herramienta', ['posicionamiento web', 'search engine optimization']),

  // Metodologías
  s('agile', 'Metodologías ágiles', 'metodologia', ['agile', 'agil', 'agiles', 'metodologia agil', 'agile methodology'], 'Agile methodologies'),
  s('scrum', 'Scrum', 'metodologia', ['sprints', 'sprint']),
  s('kanban', 'Kanban', 'metodologia', []),
  s('clean-code', 'Buenas prácticas de código', 'metodologia', ['clean code', 'solid', 'patrones de diseno', 'design patterns', 'code review', 'code reviews', 'revision de codigo', 'best practices', 'buenas practicas'], 'Clean code practices'),
  s('arquitectura', 'Arquitectura de software', 'metodologia', ['arquitectura limpia', 'clean architecture', 'arquitectura hexagonal', 'hexagonal architecture', 'ddd', 'system design'], 'Software architecture'),

  // Idiomas
  s('ingles', 'Inglés', 'idioma', ['ingles'], 'English'),
  s('espanol', 'Español', 'idioma', ['espanol', 'castellano'], 'Spanish'),
  s('frances', 'Francés', 'idioma', ['frances'], 'French'),
  s('aleman', 'Alemán', 'idioma', ['aleman'], 'German'),
  s('portugues', 'Portugués', 'idioma', ['portugues'], 'Portuguese'),

  // Habilidades blandas
  s('trabajo-equipo', 'Trabajo en equipo', 'blanda', ['colaboracion', 'colaborativo', 'team player', 'collaboration', 'collaborative', 'cross functional'], 'Teamwork'),
  s('comunicacion', 'Comunicación', 'blanda', ['comunicativo', 'comunicativa', 'habilidades comunicativas', 'communication skills', 'communicator'], 'Communication'),
  s('liderazgo', 'Liderazgo', 'blanda', ['lider tecnico', 'tech lead', 'liderar', 'mentoring', 'mentorship', 'team lead'], 'Leadership'),
  s('proactividad', 'Proactividad', 'blanda', ['proactivo', 'proactiva', 'iniciativa', 'autonomia', 'autonomo', 'autonoma', 'proactive', 'self starter', 'self motivated', 'ownership', 'autonomous'], 'Proactivity'),
  s('resolucion-problemas', 'Resolución de problemas', 'blanda', ['pensamiento analitico', 'capacidad analitica', 'problem solver', 'analytical skills', 'analytical thinking'], 'Problem solving'),
  s('atencion-cliente', 'Atención al cliente', 'blanda', ['trato con clientes', 'customer support', 'client facing'], 'Customer service'),

  // Formación
  s('titulo-informatica', 'Titulación en informática', 'otro', [
    'ingenieria informatica', 'ingenieria de sistemas', 'ingeniero de sistemas', 'ingeniero informatico',
    'ingenieria de software', 'ciencias de la computacion', 'computer science', 'grado en informatica',
    'tecnico en desarrollo', 'tecnologo en desarrollo', 'desarrollo de aplicaciones web', 'daw', 'dam',
    'computer engineering', 'software engineering degree', 'degree in computer science', 'bachelor in computer science',
    'bachelor s degree in computer science', 'cs degree',
  ], 'Computer science degree'),
]

const STORAGE_KEY = 'cv-match:custom-skills'

export function loadCustomSkills(): Skill[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Skill[]) : []
  } catch {
    return []
  }
}

export function saveCustomSkill(skill: Skill): void {
  const list = loadCustomSkills().filter((sk) => sk.id !== skill.id)
  list.push(skill)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

export function removeCustomSkill(id: string): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(loadCustomSkills().filter((sk) => sk.id !== id)))
}

export function getAllSkills(): Skill[] {
  const custom = loadCustomSkills()
  const customIds = new Set(custom.map((sk) => sk.id))
  return [...BASE_SKILLS.filter((sk) => !customIds.has(sk.id)), ...custom]
}
