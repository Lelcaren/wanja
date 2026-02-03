
import { useState, useEffect } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';

export default function Layout() {
  const location = useLocation();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { path: '/', icon: 'ri-dashboard-line', label: 'Dashboard' },
    { path: '/projects', icon: 'ri-building-line', label: 'Projects' },
    { path: '/tasks', icon: 'ri-task-line', label: 'Task List' },
    { path: '/team', icon: 'ri-team-line', label: 'Team' },
    { path: '/documents', icon: 'ri-folder-line', label: 'Documents' },
    { path: '/settings', icon: 'ri-settings-3-line', label: 'Settings' }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-gray-900 z-40 flex items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-3">
          <img 
            src="https://public.readdy.ai/ai/img_res/a7443e96-1e37-46c6-a757-fa70ee8d6426.png" 
            alt="BuildCo" 
            className="w-8 h-8 object-contain"
          />
          <span className="text-lg font-bold text-white">BuildCo</span>
        </Link>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="w-10 h-10 flex items-center justify-center text-white"
        >
          <i className={`${isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}

      {/* Sidebar - Desktop & Mobile */}
      <aside className={`
        bg-gray-900 text-white flex flex-col transition-all duration-300 z-40
        fixed lg:relative inset-y-0 left-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${isSidebarCollapsed ? 'lg:w-20' : 'w-64'}
        pt-16 lg:pt-0
      `}>
        {/* Logo - Desktop Only */}
        <div className="h-16 hidden lg:flex items-center justify-between px-6 border-b border-gray-800">
          {!isSidebarCollapsed && (
            <Link to="/" className="flex items-center gap-3">
              <img 
                src="https://public.readdy.ai/ai/img_res/a7443e96-1e37-46c6-a757-fa70ee8d6426.png" 
                alt="BuildCo" 
                className="w-8 h-8 object-contain"
              />
              <span className="text-lg font-bold">BuildCo</span>
            </Link>
          )}
          {isSidebarCollapsed && (
            <img 
              src="https://public.readdy.ai/ai/img_res/a7443e96-1e37-46c6-a757-fa70ee8d6426.png" 
              alt="BuildCo" 
              className="w-8 h-8 object-contain mx-auto"
            />
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 overflow-y-auto">
          <div className="space-y-1 px-3">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-teal-500 text-white' 
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                  title={isSidebarCollapsed ? item.label : ''}
                >
                  <i className={`${item.icon} text-xl`}></i>
                  {(!isSidebarCollapsed || isMobileMenuOpen) && (
                    <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-gray-800">
          <div className={`flex items-center gap-3 ${isSidebarCollapsed && !isMobileMenuOpen ? 'justify-center' : ''}`}>
            <div className="w-10 h-10 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold flex-shrink-0">
              <i className="ri-user-line text-lg"></i>
            </div>
            {(!isSidebarCollapsed || isMobileMenuOpen) && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">Admin User</p>
                <p className="text-xs text-gray-400 truncate">admin@buildco.com</p>
              </div>
            )}
          </div>
        </div>

        {/* Collapse Button - Desktop Only */}
        <button
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="h-12 hidden lg:flex items-center justify-center border-t border-gray-800 hover:bg-gray-800 transition-colors"
        >
          <i className={`ri-arrow-${isSidebarCollapsed ? 'right' : 'left'}-s-line text-xl`}></i>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pt-16 lg:pt-0">
        <Outlet />
      </main>
    </div>
  );
}
