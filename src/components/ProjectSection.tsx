import { Link } from 'react-router-dom'
import { Project } from '../types/project'

interface ProjectSectionProps {
  title: string
  projects: Project[]
  emptyText?: string
}

const ProjectSection = ({ title, projects, emptyText }: ProjectSectionProps) => {
  return (
    <section className="bg-white/80 dark:bg-slate-800/80 backdrop-blur border border-slate-200/70 dark:border-slate-700/60 rounded-xl shadow-sm p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h2>
        <span className="text-sm text-slate-500 dark:text-slate-300">총 {projects.length}개</span>
      </div>

      {projects.length === 0 ? (
        <div className="text-center text-slate-500 dark:text-slate-300 py-6">
          {emptyText ?? '데이터가 없습니다.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <Link
              key={project.id}
              to={`/project/${project.id}`}
              className="group block h-full"
            >
              <div className="h-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 p-4 transition hover:-translate-y-1 hover:shadow-md hover:border-blue-500">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">{project.name}</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                    {project.status}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 mb-3">{project.description}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">업데이트: {project.updatedAt}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}

export default ProjectSection
