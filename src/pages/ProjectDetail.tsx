import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import FileContent from '../components/FileContent'
import FileSidebar from '../components/FileSidebar'
import ProHeader from '../components/ProHeader'
import UploadModal from '../components/UploadModal'
import { useAuthStore } from '../store/authStore'
import { useThemeStore } from '../store/themeStore'
import { ProjectFile } from '../types/file'

const mockProjectFiles: Record<string, ProjectFile[]> = {
  default: [
    { id: 'f1', name: 'README.md', kind: 'text', content: '# 프로젝트 README\n- 소개\n- 설치\n- 실행', updatedAt: '2025-01-10' },
    { id: 'f2', name: 'specs.md', kind: 'text', content: '## 요구사항\n1. 사용자 인증\n2. 대시보드', updatedAt: '2025-01-08' },
    { id: 'f3', name: 'changelog.txt', kind: 'text', content: 'v1.0.0 - 초기 릴리스', updatedAt: '2025-01-05' },
    { id: 'f4', name: 'design.sketch', kind: 'binary', content: '', updatedAt: '2024-12-30' },
  ],
}

// localStorage 키 생성 함수
const getStorageKey = (projectId: string) => `project-files-${projectId}`

const ProjectDetail = () => {
  const { projectId } = useParams<{ projectId: string }>()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const { mode, toggle } = useThemeStore()

  // localStorage에서 파일 데이터 로드
  const loadFilesFromStorage = (): ProjectFile[] => {
    if (!projectId) return []
    try {
      const stored = localStorage.getItem(getStorageKey(projectId))
      if (stored) {
        return JSON.parse(stored)
      }
    } catch (error) {
      console.error('파일 로드 오류:', error)
    }
    return structuredClone(mockProjectFiles.default ?? [])
  }

  const initialFiles = useMemo(() => loadFilesFromStorage(), [projectId])

  const [files, setFiles] = useState<ProjectFile[]>(initialFiles)
  const [selectedId, setSelectedId] = useState<string | undefined>(initialFiles[0]?.id)
  const [uploadOpen, setUploadOpen] = useState(false)

  // 파일 변경 시 localStorage에 저장
  useEffect(() => {
    if (!projectId) return
    try {
      localStorage.setItem(getStorageKey(projectId), JSON.stringify(files))
    } catch (error) {
      console.error('파일 저장 오류:', error)
    }
  }, [files, projectId])

  const selectedFile = files.find((f) => f.id === selectedId)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleSaveContent = (content: string) => {
    if (!selectedFile) return
    const updatedFiles = files.map((f) =>
      f.id === selectedFile.id
        ? { ...f, content, updatedAt: new Date().toISOString().slice(0, 10) }
        : f
    )
    setFiles(updatedFiles)
    
    // localStorage에 즉시 저장
    if (projectId) {
      try {
        localStorage.setItem(getStorageKey(projectId), JSON.stringify(updatedFiles))
      } catch (error) {
        console.error('저장 오류:', error)
      }
    }
  }

  const handleCreateFile = () => {
    const newFile: ProjectFile = {
      id: crypto.randomUUID(),
      name: `new-file-${files.length + 1}.txt`,
      kind: 'text',
      content: '',
      updatedAt: new Date().toISOString().slice(0, 10),
    }
    setFiles((prev) => [newFile, ...prev])
    setSelectedId(newFile.id)
  }

  const handleUpload = (name: string, content: string, kind: 'text' | 'binary') => {
    const newFile: ProjectFile = {
      id: crypto.randomUUID(),
      name,
      kind,
      content,
      updatedAt: new Date().toISOString().slice(0, 10),
    }
    setFiles((prev) => [newFile, ...prev])
    setSelectedId(newFile.id)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <ProHeader
          userEmail={user?.email ?? 'Guest'}
          onLogout={handleLogout}
          onToggleTheme={toggle}
          themeMode={mode}
        />

        <div className="flex flex-col lg:flex-row gap-4">
          <FileSidebar
            files={files}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onCreate={handleCreateFile}
            onUpload={() => setUploadOpen(true)}
          />

          <FileContent
            file={selectedFile}
            onSave={handleSaveContent}
          />
        </div>

        <UploadModal
          open={uploadOpen}
          onClose={() => setUploadOpen(false)}
          onUpload={handleUpload}
        />
      </div>
    </div>
  )
}

export default ProjectDetail
