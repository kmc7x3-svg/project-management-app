import { useRef, useState } from 'react'

interface UploadModalProps {
  open: boolean
  onClose: () => void
  onUpload: (name: string, content: string, kind: 'text' | 'binary') => void
}

const UploadModal = ({ open, onClose, onUpload }: UploadModalProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  if (!open) return null

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setUploading(true)

    try {
      // 텍스트 파일인지 확인
      const isTextFile = file.type.startsWith('text/') || 
                        file.name.endsWith('.txt') || 
                        file.name.endsWith('.md') || 
                        file.name.endsWith('.js') || 
                        file.name.endsWith('.ts') || 
                        file.name.endsWith('.tsx') || 
                        file.name.endsWith('.jsx') || 
                        file.name.endsWith('.json') || 
                        file.name.endsWith('.css') ||
                        file.name.endsWith('.html')

      if (isTextFile) {
        // 텍스트 파일 읽기
        const content = await file.text()
        onUpload(file.name, content, 'text')
      } else {
        // 바이너리 파일인 경우
        onUpload(file.name, '', 'binary')
      }
      
      // 파일 입력 초기화
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
      onClose()
    } catch (error) {
      console.error('파일 읽기 오류:', error)
      alert('파일을 읽는 중 오류가 발생했습니다.')
    } finally {
      setUploading(false)
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <div className="w-full max-w-lg bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 p-6 space-y-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">파일 업로드</h3>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
              로컬 파일을 선택하여 업로드하세요.
            </p>
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileSelect}
              className="hidden"
              accept="*/*"
            />
            <button
              onClick={handleClick}
              disabled={uploading}
              className="w-full px-4 py-3 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploading ? '업로드 중...' : '📁 파일 선택'}
            </button>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400">
            텍스트 파일(.txt, .md, .js, .ts 등)은 내용이 표시되며, 다른 파일은 바이너리로 처리됩니다.
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={onClose}
            disabled={uploading}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 disabled:opacity-50"
          >
            취소
          </button>
        </div>
      </div>
    </div>
  )
}

export default UploadModal
