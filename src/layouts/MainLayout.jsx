import { useMemo, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import TopNav from '../components/TopNav'
import ComposeModal from '../components/mail/ComposeModal'
import { ShellCtx } from '../context/ShellContext'

export default function MainLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [compose, setCompose] = useState(null)

  const shell = useMemo(() => ({ openCompose: (p = {}) => setCompose(p) }), [])

  return (
    <ShellCtx.Provider value={shell}>
      <div className="flex h-screen overflow-hidden">
        <Sidebar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
          onCompose={() => setCompose({})}
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopNav onMenu={() => setMobileOpen(true)} onCompose={() => setCompose({})} />
          <main className="relative flex-1 overflow-y-auto">
            <div className="mx-auto w-full max-w-[1500px] px-4 py-5 sm:px-6 lg:px-8">
              <Outlet />
            </div>
          </main>
        </div>
        {compose && <ComposeModal prefill={compose} onClose={() => setCompose(null)} />}
      </div>
    </ShellCtx.Provider>
  )
}
