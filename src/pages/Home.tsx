import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import ProHeader from '../components/ProHeader'
import ProjectCarousel from '../components/ProjectCarousel'
import ProjectSection from '../components/ProjectSection'
import SiteFooter from '../components/SiteFooter'
import { useAuthStore } from '../store/authStore'
import { useThemeStore } from '../store/themeStore'
import { Project } from '../types/project'

const mockProjects: Project[] = [
  { id: 'p1', name: '프로젝트 알파', description: '알파 기능 개발 및 통합', status: 'in-progress', updatedAt: '2025-01-10' },
  { id: 'p2', name: '프로젝트 베타', description: '베타 사용자 온보딩 개선', status: 'completed', updatedAt: '2024-12-28' },
  { id: 'p3', name: '프로젝트 감마', description: '대시보드 리뉴얼 작업', status: 'in-progress', updatedAt: '2025-01-08' },
  { id: 'p4', name: '프로젝트 델타', description: '모바일 최적화', status: 'planned', updatedAt: '2024-12-18' },
  { id: 'p5', name: '프로젝트 에코', description: '알림 시스템 개선', status: 'completed', updatedAt: '2024-12-30' },
  { id: 'p6', name: '프로젝트 포닉스', description: '리포트 자동화 모듈', status: 'in-progress', updatedAt: '2025-01-05' },
  { id: 'p7', name: '프로젝트 세븐', description: '보안 점검 및 패치', status: 'planned', updatedAt: '2024-12-10' },
  { id: 'p8', name: '프로젝트 오메가', description: 'API 게이트웨이 교체', status: 'completed', updatedAt: '2024-12-22' },
  { id: 'p9', name: '프로젝트 나인', description: '검색 성능 개선', status: 'in-progress', updatedAt: '2025-01-02' },
  { id: 'p10', name: '프로젝트 텐', description: '자동 추천 알고리즘', status: 'in-progress', updatedAt: '2025-01-12' },
]

const Home = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const { mode, toggle } = useThemeStore()

  const sortedProjects = useMemo(
    () => [...mockProjects].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()),
    []
  )

  const recentProjects = useMemo(() => sortedProjects.slice(0, 4), [sortedProjects])
  const inProgressProjects = useMemo(() => sortedProjects.filter((p) => p.status === 'in-progress'), [sortedProjects])
  const completedProjects = useMemo(() => sortedProjects.filter((p) => p.status === 'completed'), [sortedProjects])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProHeader
          userEmail={user?.email ?? 'Guest'}
          onLogout={handleLogout}
          onToggleTheme={toggle}
          themeMode={mode}
        />

        <main className="space-y-6">
          <ProjectCarousel projects={sortedProjects} />

          <ProjectSection
            title="최근 작업한 프로젝트"
            projects={recentProjects}
            emptyText="최근에 작업한 프로젝트가 없습니다."
          />

          <ProjectSection
            title="진행중 프로젝트"
            projects={inProgressProjects}
            emptyText="진행중인 프로젝트가 없습니다."
          />

          <ProjectSection
            title="완료 프로젝트"
            projects={completedProjects}
            emptyText="완료된 프로젝트가 없습니다."
          />
        </main>

        <SiteFooter />
      </div>
    </div>
  )
}

export default Home
