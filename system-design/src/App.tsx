import { MenuOutlined } from '@ant-design/icons'
import { useState } from 'react'
import './App.css'
import LoginModal from './modals/login-modal'
import PricingModal from './modals/pricing-modal'
import ContentPage from './pages/content-page'
import { SystemDesignLogo } from './pages/logo'
import { MENU } from './pages/menu'


function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [current, setCurrent] = useState('beginner')
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({})
  const [searchQuery, setSearchQuery] = useState('')

  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const [pricingModalOpen, setPricingModalOpen] = useState(false)

  const handleMenuClick = (key: string) => {
    setCurrent(key)
    setSidebarOpen(false)
  }

  const toggleCategory = (categoryKey: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryKey]: !prev[categoryKey]
    }))
  }

  const renderContent = () => {
    return <ContentPage content={`Content for ${current}`} />
  }

  const filterMenuBySearch = () => {
    if (!searchQuery.trim()) {
      return MENU
    }

    const query = searchQuery.toLowerCase()
    const filteredMenu: typeof MENU = {} as typeof MENU

    Object.entries(MENU).forEach(([levelKey, levelData]) => {
      const filteredLevel: Record<string, string[]> = {}

      Object.entries(levelData).forEach(([categoryKey, topics]) => {
        const filteredTopics = (topics as string[]).filter(topic =>
          topic.toLowerCase().includes(query)
        )

        if (filteredTopics.length > 0) {
          filteredLevel[categoryKey] = filteredTopics
        }
      })

      if (Object.keys(filteredLevel).length > 0) {
        filteredMenu[levelKey as keyof typeof MENU] = filteredLevel as any
      }
    })

    return filteredMenu
  }

  const renderMenuItems = () => {
    const filteredMenu = filterMenuBySearch()

    return Object.entries(filteredMenu).map(([levelKey, levelData]) => (
      <div key={levelKey} className="mb-4">
        <button
          onClick={() => toggleCategory(levelKey)}
          className="w-full flex items-center justify-between px-4 py-2 text-left font-semibold text-gray-900 hover:bg-gray-100 rounded-lg capitalize"
        >
          <span>{levelKey}</span>
          <svg
            className={`w-4 h-4 transition-transform ${expandedCategories[levelKey] ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {expandedCategories[levelKey] && (
          <div className="ml-2 mt-2 space-y-2">
            {Object.entries(levelData).map(([categoryKey, topics]) => (
              <div key={categoryKey} className="mb-3">
                <div className="px-4 py-1 text-sm font-medium text-gray-600 capitalize">
                  {categoryKey.replace(/_/g, ' ')}
                </div>
                <ul className="space-y-1">
                  {(topics as string[]).map((topic) => (
                    <li key={topic}>
                      <button
                        onClick={() => handleMenuClick(topic)}
                        className={`w-full text-left px-4 py-2 text-sm rounded-lg transition-colors ${current === topic
                          ? 'bg-blue-50 text-blue-600'
                          : 'text-gray-700 hover:bg-gray-100'
                          }`}
                      >
                        {topic}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    ))
  }

  const renderSearchBar = () => (
    <div className="p-4 border-b border-gray-200">
      <div className="relative">
        <input
          type="text"
          placeholder="Search topics..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 pl-10 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <svg
          className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex md:flex-col md:w-80 bg-white border-r border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <SystemDesignLogo />
            <h1 className="text-xl font-bold">System Design</h1>
          </div>
        </div>
        {renderSearchBar()}
        <nav className="flex-1 p-4 overflow-y-auto">
          {renderMenuItems()}
        </nav>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Mobile */}
      <aside
        className={`fixed top-0 left-0 h-full w-80 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 md:hidden ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <SystemDesignLogo />
            <h1 className="text-xl font-bold">System Design</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        {renderSearchBar()}
        <nav className="p-4 overflow-y-auto">
          {renderMenuItems()}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SystemDesignLogo />
            <h1 className="text-lg font-semibold">System Design</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-gray-700 hover:text-gray-900"
          >
            <MenuOutlined className="text-xl" />
          </button>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
          <LoginModal
            open={loginModalOpen}
            onClose={() => setLoginModalOpen(false)}
          />
          <PricingModal
            open={pricingModalOpen}
            onClose={() => setPricingModalOpen(false)}
          />
        </main>
      </div>
    </div>
  )
}

export default App
