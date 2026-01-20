const SiteFooter = () => {
  return (
    <footer className="mt-10 text-center text-sm text-slate-500 dark:text-slate-400 py-6">
      <p className="font-semibold text-slate-700 dark:text-slate-200">prospace</p>
      <p className="mt-1">© {new Date().getFullYear()} prospace. All rights reserved.</p>
      <p className="mt-1">문의: support@prospace.example.com</p>
    </footer>
  )
}

export default SiteFooter
