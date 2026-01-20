import { ProjectFile } from '../types/file'

interface FileSidebarProps {
  files: ProjectFile[]
  selectedId?: string
  onSelect: (id: string) => void
  onCreate: () => void
  onUpload: () => void
}

const FileSidebar = ({ files, selectedId, onSelect, onCreate, onUpload }: FileSidebarProps) => {
  return (
    <aside className="w-full lg:w-64 flex-shrink-0 bg-white/80 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/60 rounded-xl shadow-sm p-4 h-full">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">파일 목록</h2>
        <span className="text-xs text-slate-500 dark:text-slate-300">{files.length}개</span>
      </div>

      <div className="flex gap-2 mb-4">
        <button
          onClick={onCreate}
          className="flex-1 text-sm px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          파일 생성
        </button>
        <button
          onClick={onUpload}
          className="flex-1 text-sm px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition"
        >
          업로드
        </button>
      </div>

      <div className="space-y-2 max-h-[60vh] overflow-auto pr-1">
        {files.map((file) => {
          const isActive = file.id === selectedId
          return (
            <button
              key={file.id}
              onClick={() => onSelect(file.id)}
              className={`w-full text-left px-3 py-2 rounded-lg border transition ${
                isActive
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/40 text-blue-800 dark:text-blue-100'
                  : 'border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-blue-300'
              }`}
            >
              <div className="text-sm font-semibold">{file.name}</div>
              <div className="text-xs text-slate-500 dark:text-slate-300 mt-1">{file.updatedAt}</div>
            </button>
          )
        })}
        {files.length === 0 && (
          <div className="text-sm text-slate-500 dark:text-slate-300 text-center py-6">
            파일이 없습니다.
          </div>
        )}
      </div>
    </aside>
  )
}

export default FileSidebar
