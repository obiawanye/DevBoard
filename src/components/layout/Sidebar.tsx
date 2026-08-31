import {
  LayoutDashboard,
  FolderKanban,
  CircleCheck,
  Activity,
  Settings,
} from 'lucide-react'

const navigationItems = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Projects',
    icon: FolderKanban,
  },
  {
    label: 'Issues',
    icon: CircleCheck,
  },
  {
    label: 'Activity',
    icon: Activity,
  },
  {
    label: 'Settings',
    icon: Settings,
  },
]

function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col border-r border-slate-200 bg-white">
      <div className="flex h-16 items-center border-b border-slate-200 px-6">
        <h1 className="text-lg font-bold text-slate-900">
          DevBoard
        </h1>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {navigationItems.map((item) => {
          const Icon = item.icon

          return (
            <button
              key={item.label}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <Icon size={18} />
              {item.label}
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar