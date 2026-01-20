import { Link } from 'react-router-dom'
import { ThemeMode } from '../store/themeStore'

interface ProHeaderProps {
  userEmail?: string
  onLogout: () => void
  onToggleTheme: () => void
  themeMode: ThemeMode
}

const ProHeader = ({ userEmail, onLogout, onToggleTheme, themeMode }: ProHeaderProps) => {
  return (
    <header className="bg-white/80 dark:bg-slate-800/80 backdrop-blur rounded-xl shadow-sm border border-slate-200/70 dark:border-slate-700/60 px-6 py-4 mb-6">
      <div className="flex items-center justify-between">
        <Link to="/home" className="flex items-center gap-3 hover:opacity-80 transition">
          <div className="h-10 w-10 rounded-lg bg-blue-600 text-white font-bold flex items-center justify-center">
            P
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Workspace</p>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">prospace</h1>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-700/80 text-sm text-slate-700 dark:text-slate-200">
            <span className="mr-2 text-slate-500 dark:text-slate-300">사용자</span>
            <span className="font-semibold">{userEmail ?? 'Guest'}</span>
          </div>

          <button
            onClick={onToggleTheme}
            className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/80 transition text-sm"
          >
            {themeMode === 'dark' ? '라이트 모드' : '다크 모드'}
          </button>

          <button
            onClick={onLogout}
            className="px-3 py-2 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition"
          >
            로그아웃
          </button>
        </div>
      </div>
    </header>
  )
}

export default ProHeader
