import type { Course } from '~/types/course'

const defaultCourses: Course[] = [
  { id: '1', title: 'Agricultura Familiar', category: 'Recursos Naturais', workload: '40 horas', level: 'Básico', description: 'Conhecimentos para fortalecer a produção familiar e o desenvolvimento rural sustentável.', url: 'https://moodle.ifrs.edu.br/course/index.php', featured: true },
  { id: '2', title: 'Administração: fundamentos', category: 'Gestão e Negócios', workload: '40 horas', level: 'Básico', description: 'Uma introdução prática aos principais fundamentos da administração e da organização.', url: 'https://moodle.ifrs.edu.br/course/index.php', featured: true },
  { id: '3', title: 'Agente de Informações Turísticas', category: 'Turismo e Hospitalidade', workload: '160 horas', level: 'Básico', description: 'Formação inicial para atendimento, orientação e valorização dos destinos locais.', url: 'https://moodle.ifrs.edu.br/course/index.php' },
  { id: '4', title: 'Lógica de Programação', category: 'Informática', workload: '40 horas', level: 'Básico', description: 'Aprenda a organizar ideias e resolver problemas usando fundamentos de programação.', url: 'https://moodle.ifrs.edu.br/course/index.php' },
  { id: '5', title: 'Alimentação Saudável e Sustentável', category: 'Ambiente e Saúde', workload: '30 horas', level: 'Básico', description: 'Práticas e escolhas conscientes para uma alimentação equilibrada e sustentável.', url: 'https://moodle.ifrs.edu.br/course/index.php' },
  { id: '6', title: 'Alfabetização e Letramento', category: 'Educação', workload: '40 horas', level: 'Básico', description: 'Conceitos e estratégias fundamentais para apoiar práticas de alfabetização.', url: 'https://moodle.ifrs.edu.br/course/index.php' }
]

export const useCourses = () => {
  const courses = useState<Course[]>('courses', () => defaultCourses)
  const hydrated = useState('courses-hydrated', () => false)

  const hydrate = () => {
    if (!import.meta.client || hydrated.value) return
    try {
      const saved = localStorage.getItem('rarra-demo-courses')
      if (saved) courses.value = JSON.parse(saved)
    } catch { /* mantém os dados demonstrativos */ }
    hydrated.value = true
  }

  const persist = () => {
    if (import.meta.client) localStorage.setItem('rarra-demo-courses', JSON.stringify(courses.value))
  }

  const addCourse = (course: Omit<Course, 'id'>) => {
    courses.value.unshift({ ...course, id: crypto.randomUUID() })
    persist()
  }

  const resetCourses = () => {
    courses.value = structuredClone(defaultCourses)
    persist()
  }

  return { courses, hydrate, addCourse, resetCourses }
}
