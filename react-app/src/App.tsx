import { MenuOutlined } from '@ant-design/icons'
import { useEffect, useState } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import './App.css'
import { saveUserData } from './modals/fetchServer'
import LoginModal, { type UserData } from './modals/login-modal'
import PricingModal from './modals/pricing-modal'
import Footer from './pages/footer'
import { SystemDesignLogo } from './pages/logo'
import { MENU } from './pages/menu'


function App() {


  const { concept } = useParams<{ concept?: string }>()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [current, setCurrent] = useState(() => {
    // Initialize from URL or default
    const path = location.pathname.slice(1) // Remove leading slash
    return path || concept || 'fundamentals'
  })
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>(() => {
    // Initialize all categories as expanded by default
    const initialExpanded: Record<string, boolean> = {}
    Object.keys(MENU).forEach(levelKey => {
      initialExpanded[levelKey] = true
    })
    return initialExpanded
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [htmlContent, setHtmlContent] = useState<string>('')

  const [loginModalOpen, setLoginModalOpen] = useState(false)
  const [pricingModalOpen, setPricingModalOpen] = useState(false)
  const [viewedPagesCount, setViewedPagesCount] = useState(() => {
    const saved = localStorage.getItem('viewedPagesCount')
    return saved ? parseInt(saved, 10) : 0
  })
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    // Initialize from localStorage
    return !!localStorage.getItem('userEmail')
  })
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Initialize from localStorage or system preference
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      return savedTheme === 'dark'
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  // Apply dark mode class on mount and when isDarkMode changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light')
  }, [isDarkMode])

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev)
  }


  const scrollToTop = () => {
    setTimeout(() => {
      const pageContainer = document.querySelector('#page-container');
      if (pageContainer) {
        pageContainer.scrollTo({ top: 0 });
      }
    }, 100);
  }



  // Update current when concept param changes or URL changes
  useEffect(() => {
    // Don't handle /public/ routes
    if (location.pathname.startsWith('/public/')) {
      return
    }

    const path = location.pathname.slice(1) // Remove leading slash
    const newConcept = concept || path || 'fundamentals'
    if (newConcept !== current) {
      setCurrent(newConcept)
    }
  }, [concept, location.pathname])

  const handleMenuClick = (key: string) => {
    setCurrent(key)
    setSidebarOpen(false)
    // Update URL without page reload using React Router
    window.history.pushState({}, '', `/${key}`)
    setViewedPagesCount(prev => {
      const newCount = prev + 1
      localStorage.setItem('viewedPagesCount', newCount.toString())
      return newCount
    })

    scrollToTop()
  }


  const handleLoginSuccess = ({ isPaid }: { isPaid: boolean }) => {
    setLoginModalOpen(false)
    setIsLoggedIn(true)

    // Check if user needs to pay
    if (!isPaid) {
      setPricingModalOpen(true)
    }
  }

  useEffect(() => {
    // Check URL parameters for payment validation
    const urlParams = new URLSearchParams(window.location.search)
    const isPaidParam = urlParams.get('isPaid')
    const validParam = urlParams.get('valid')

    if (isPaidParam === 'true' && validParam === 'true') {

      if (isLoggedIn === false) {
        setPricingModalOpen(false)
        setLoginModalOpen(true)
        return
      }


      localStorage.setItem('isPaid', 'true')
      // Clean up URL by removing query parameters
      window.history.replaceState({}, document.title, window.location.pathname)

      const userData: UserData = {
        _id: localStorage.getItem('_id') || '',
        userName: localStorage.getItem('userName') || '',
        userEmail: localStorage.getItem('userEmail') || '',
        browserId: localStorage.getItem('browserId') || '',

        isPaid: true,
        paidAt: new Date().toISOString(),
      }
      saveUserData(userData);


      // Track conversion event
      if (typeof (window as any).gtag === 'function') {
        (window as any).gtag('event', 'conversion', {
          'send_to': 'AW-16654625620/g_SKCK73jIkcENTWxYU-',
          'transaction_id': '',
          'value': 1,
          'currency': 'USD',
          'new_customer': true,
        });
      }
    }

    // Check if user is logged in
    const userEmail = localStorage.getItem('userEmail')
    const isPaid = localStorage.getItem('isPaid') === 'true'
    setIsLoggedIn(!!userEmail)

    if (userEmail && !isPaid) {
      // User is logged in but hasn't paid
      setPricingModalOpen(true)
    } else if (!userEmail && viewedPagesCount >= 3) {
      // User is not logged in and has viewed 3 pages
      setLoginModalOpen(true)
    }
  }, [viewedPagesCount, isLoggedIn])

  useEffect(() => {
    // Don't load HTML content for /public/ routes
    if (location.pathname.startsWith('/public/')) {
      return
    }

    const loadHtmlContent = async () => {
      try {
        // Convert the current category to a filename (e.g., "fundamentals" -> "fundamentals")
        const filename = current.toLowerCase().replace(/\s+/g, '_')
        const response = await fetch(`/concepts/${filename}.html`)

        if (response.ok) {
          const html = await response.text()
          setHtmlContent(html)




        } else {
          setHtmlContent('')
        }
      } catch (error) {
        console.error('Error loading HTML content:', error)
        setHtmlContent('')
      }
    }

    loadHtmlContent()
  }, [current, location.pathname])




  const toggleCategory = (categoryKey: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryKey]: !prev[categoryKey]
    }))
  }

  // Get all categories in order
  const getAllCategories = () => {
    const categories: string[] = []
    Object.values(MENU).forEach(levelData => {
      Object.keys(levelData).forEach(categoryKey => {
        categories.push(categoryKey)
      })
    })
    return categories
  }

  const getNavigationInfo = () => {
    const allCategories = getAllCategories()
    const currentIndex = allCategories.indexOf(current)

    return {
      hasPrevious: currentIndex > 0,
      hasNext: currentIndex < allCategories.length - 1,
      previous: currentIndex > 0 ? allCategories[currentIndex - 1] : null,
      next: currentIndex < allCategories.length - 1 ? allCategories[currentIndex + 1] : null
    }
  }

  const handlePrevious = () => {
    const { previous } = getNavigationInfo()
    if (previous) {
      handleMenuClick(previous)
    }
  }

  const handleNext = () => {
    const { next } = getNavigationInfo()
    if (next) {
      handleMenuClick(next)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('userEmail')
    localStorage.removeItem('isPaid')
    setIsLoggedIn(false)
  }
  const renderContent = () => {
    if (htmlContent) {
      return (
        <div id="page-container" className="h-full overflow-y-auto">
          <div
            id="content-page"
            className="max-w-7xl mx-auto px-4 py-8"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />



        </div>
      )
    }
    return null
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
        // Check if category name matches
        if (categoryKey.toLowerCase().includes(query)) {
          filteredLevel[categoryKey] = topics as string[]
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
          className="w-full cursor-pointer flex items-center justify-between px-4 py-2 text-left font-semibold text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg capitalize"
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
            {Object.entries(levelData).map(([categoryKey]) => (
              <div key={categoryKey} className="mb-3">
                <button
                  onClick={() => handleMenuClick(categoryKey)}
                  className={`w-full cursor-pointer text-left px-4 py-2 text-sm rounded-lg transition-colors capitalize ${current === categoryKey
                    ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-medium'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                >
                  {categoryKey.replace(/_/g, ' ')}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    ))
  }

  const renderSearchBar = () => (
    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
      <div className="relative">
        <input
          type="text"
          placeholder="Search topics..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 pl-10 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <svg
          className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
    </div>
  )

  const renderNavigationButtons = () => {
    const { hasPrevious, hasNext, previous, next } = getNavigationInfo()

    return (
      <div className="flex items-center justify-between px-4 py-6 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <button
          onClick={handlePrevious}
          disabled={!hasPrevious}
          className={`flex cursor-pointer items-center gap-2 px-4 py-2 rounded-lg transition-colors ${hasPrevious
            ? 'text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30'
            : 'text-gray-400 dark:text-gray-600 cursor-not-allowed'
            }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="font-medium">
            {hasPrevious && previous ? (
              <span className="capitalize">{previous.replace(/_/g, ' ')}</span>
            ) : (
              'Previous'
            )}
          </span>
        </button>

        <button
          onClick={handleNext}
          disabled={!hasNext}
          className={`flex cursor-pointer items-center gap-2 px-4 py-2 rounded-lg transition-colors ${hasNext
            ? 'text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30'
            : 'text-gray-400 dark:text-gray-600 cursor-not-allowed'
            }`}
        >
          <span className="font-medium">
            {hasNext && next ? (
              <span className="capitalize">{next.replace(/_/g, ' ')}</span>
            ) : (
              'Next'
            )}
          </span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    )
  }

  const renderAuthButton = () => {
    if (isLoggedIn) {
      return (
        <button
          onClick={handleLogout}
          className="w-full cursor-pointer flex items-center gap-2 px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors rounded-lg"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span className="font-medium">Logout</span>
        </button>
      )
    }

    return (
      <button
        onClick={() => setLoginModalOpen(true)}
        className="w-full cursor-pointer flex items-center gap-2 px-4 py-3 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors rounded-lg"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
        </svg>
        <span className="font-medium">Login</span>
      </button>
    )
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex md:flex-col md:w-80 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div id="logo-id" className="flex items-center gap-3">
            <SystemDesignLogo />
            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">System Design</h1>
            <button
              onClick={toggleDarkMode}
              className="p-2 cursor-pointer rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <svg className="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>
        </div>
        {renderSearchBar()}
        <nav className="flex-1 p-4 overflow-y-auto">
          {renderMenuItems()}
        </nav>
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          {renderAuthButton()}
          <Footer />
        </div>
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
        className={`fixed top-0 left-0 h-full w-80 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 z-50 transform transition-transform duration-300 md:hidden flex flex-col ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <SystemDesignLogo />
            <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">System Design</h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 cursor-pointer rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <svg className="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
            <button
              onClick={() => setSidebarOpen(false)}
              className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        {renderSearchBar()}
        <nav className="flex-1 p-4 overflow-y-auto">
          {renderMenuItems()}
        </nav>
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          {renderAuthButton()}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SystemDesignLogo />
            <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">System Design</h1>
          </div>
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 cursor-pointer"
          >
            <MenuOutlined className="text-xl" />
          </button>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto">
          {renderContent()}
          {renderNavigationButtons()}
          <LoginModal
            open={loginModalOpen}
            onClose={() => setLoginModalOpen(false)}
            onSuccess={handleLoginSuccess}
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
