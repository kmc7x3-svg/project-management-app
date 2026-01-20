import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Project } from '../types/project'

interface ProjectCarouselProps {
  projects: Project[]
}

const PAGE_SIZE = 4

const ProjectCarousel = ({ projects }: ProjectCarouselProps) => {
  const [start, setStart] = useState(0)

  const totalPages = useMemo(() => Math.max(Math.ceil(projects.length / PAGE_SIZE), 1), [projects.length])
  const currentPage = Math.floor(start / PAGE_SIZE) + 1

  const visible = projects.slice(start, start + PAGE_SIZE)

  const handlePrev = () => setStart((prev) => Math.max(prev - PAGE_SIZE, 0))
  const handleNext = () => setStart((prev) => {
    const next = prev + PAGE_SIZE
    return next >= projects.length ? prev : next
  })

  return (
    <section className="bg-white/80 dark:bg-slate-800/80 backdrop-blur border border-slate-200/70 dark:border-slate-700/60 rounded-xl shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">프로젝트 캐러셀</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            disabled={start === 0}
            className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ◀
          </button>
          <button
            onClick={handleNext}
            disabled={start + PAGE_SIZE >= projects.length}
            className="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ▶
          </button>
          <span className="text-sm text-slate-500 dark:text-slate-300">{currentPage} / {totalPages}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {visible.map((project) => (
          <Link
            key={project.id}
            to={`/project/${project.id}`}
            className="group block h-full"
          >
            <div className="h-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 p-4 transition hover:-translate-y-1 hover:shadow-md hover:border-blue-500">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">{project.name}</h3>
                <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-200">
                  {project.status}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 mb-3">{project.description}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">업데이트: {project.updatedAt}</p>
            </div>
          </Link>
        ))}
        {visible.length === 0 && (
          <div className="col-span-full text-center text-slate-500 dark:text-slate-300 py-6">
            표시할 프로젝트가 없습니다.
          </div>
        )}
      </div>
    </section>
  )
}

export default ProjectCarousel
