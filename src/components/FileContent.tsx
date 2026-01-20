import { useEffect, useState } from 'react'
import { ProjectFile } from '../types/file'

interface FileContentProps {
  file?: ProjectFile
  onSave: (content: string) => void
}

const FileContent = ({ file, onSave }: FileContentProps) => {
  const [draft, setDraft] = useState('')
  const [isDirty, setIsDirty] = useState(false)

  useEffect(() => {
    setDraft(file?.content ?? '')
    setIsDirty(false)
  }, [file?.id, file?.content])

  if (!file) {
    return (
      <div className="flex-1 bg-white/80 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/60 rounded-xl shadow-sm p-6 flex items-center justify-center text-slate-500 dark:text-slate-300">
        파일을 선택하세요.
      </div>
    )
  }

  const handleChange = (value: string) => {
    setDraft(value)
    setIsDirty(value !== file.content)
  }

  const handleSave = () => {
    onSave(draft)
    setIsDirty(false)
  }

  const isText = file.kind === 'text'

  return (
    <div className="flex-1 bg-white/80 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/60 rounded-xl shadow-sm p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{file.name}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-300">상태: {isDirty ? '수정중' : '저장됨'}</p>
        </div>
        <button
          onClick={handleSave}
          disabled={!isDirty}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          저장
        </button>
      </div>

      {isText ? (
        <textarea
          value={draft}
          onChange={(e) => handleChange(e.target.value)}
          className="w-full min-h-[320px] flex-1 p-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      ) : (
        <div className="text-slate-500 dark:text-slate-300">
          이 파일은 텍스트 편집을 지원하지 않습니다.
        </div>
      )}
    </div>
  )
}

export default FileContent
