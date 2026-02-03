
import { useState } from 'react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('company');
  const [userRole] = useState<'admin' | 'worker'>('admin');
  const [showMobileNav, setShowMobileNav] = useState(false);

  const projectBudgets = [
    {
      id: 1,
      name: 'Kitchen Remodel',
      client: 'Johnson Family',
      totalBudget: 85000,
      spent: 73950,
      status: 'On Track'
    },
    {
      id: 2,
      name: 'Office Building Renovation',
      client: 'TechCorp Inc.',
      totalBudget: 450000,
      spent: 312750,
      status: 'In Progress'
    },
    {
      id: 3,
      name: 'Bathroom Renovation',
      client: 'Smith Residence',
      totalBudget: 35000,
      spent: 28700,
      status: 'Almost Done'
    },
    {
      id: 4,
      name: 'Residential Complex A',
      client: 'Metro Developers',
      totalBudget: 520000,
      spent: 364000,
      status: 'In Progress'
    },
    {
      id: 5,
      name: 'HVAC Installation',
      client: 'Greenfield Mall',
      totalBudget: 95000,
      spent: 64600,
      status: 'On Track'
    },
    {
      id: 6,
      name: 'Electrical Wiring - Office',
      client: 'Downtown Plaza',
      totalBudget: 60000,
      spent: 48450,
      status: 'Almost Done'
    }
  ];

  const totalBudget = projectBudgets.reduce((sum, p) => sum + p.totalBudget, 0);
  const totalSpent = projectBudgets.reduce((sum, p) => sum + p.spent, 0);
  const totalRemaining = totalBudget - totalSpent;
  const overallPercentage = Math.round((totalSpent / totalBudget) * 100);

  const teamOverview = {
    totalMembers: 48,
    activeProjects: 24,
    completedTasks: 1247,
    pendingTasks: 156
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getPercentage = (spent: number, total: number) => {
    return Math.round((spent / total) * 100);
  };

  const getBudgetStatusColor = (percentage: number) => {
    if (percentage >= 90) return 'text-red-600 bg-red-50';
    if (percentage >= 75) return 'text-orange-600 bg-orange-50';
    return 'text-green-600 bg-green-50';
  };

  const getProgressBarColor = (percentage: number) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 75) return 'bg-orange-500';
    return 'bg-teal-500';
  };

  const navItems = [
    { id: 'company', icon: 'ri-building-line', label: 'Company Info' },
    { id: 'budget', icon: 'ri-money-dollar-circle-line', label: 'Budget Overview' },
    { id: 'team', icon: 'ri-team-line', label: 'Team Management' },
    { id: 'users', icon: 'ri-user-settings-line', label: 'Users & Roles' },
    { id: 'notifications', icon: 'ri-notification-line', label: 'Notifications' },
    { id: 'security', icon: 'ri-lock-line', label: 'Security' }
  ];

  if (userRole !== 'admin') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl border border-gray-200 p-8 sm:p-12 text-center max-w-md w-full">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="ri-lock-line text-3xl sm:text-4xl text-red-600"></i>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">Access Restricted</h2>
          <p className="text-sm sm:text-base text-gray-600 mb-6">
            Settings are only accessible to administrators. Please contact your project manager if you need to make changes.
          </p>
          <button 
            onClick={() => window.history.back()}
            className="w-full sm:w-auto px-6 py-3 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Settings</h1>
            <p className="text-sm text-gray-500 mt-1 hidden sm:block">Manage your account and application preferences</p>
          </div>
          <div className="flex items-center gap-2 px-2 sm:px-3 py-2 bg-teal-50 rounded-lg">
            <i className="ri-shield-check-line text-teal-600"></i>
            <span className="text-xs sm:text-sm font-medium text-teal-700 hidden sm:inline">Admin Access</span>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Mobile Navigation Toggle */}
          <div className="lg:hidden">
            <button
              onClick={() => setShowMobileNav(!showMobileNav)}
              className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <i className={`${navItems.find(n => n.id === activeTab)?.icon} text-lg text-teal-600`}></i>
                <span className="font-medium text-gray-900">{navItems.find(n => n.id === activeTab)?.label}</span>
              </div>
              <i className={`ri-arrow-${showMobileNav ? 'up' : 'down'}-s-line text-gray-400`}></i>
            </button>
            
            {showMobileNav && (
              <div className="mt-2 bg-white rounded-xl border border-gray-200 p-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setShowMobileNav(false);
                    }}
                    className={`w-full px-4 py-3 text-sm font-medium rounded-lg text-left flex items-center gap-3 ${
                      activeTab === item.id ? 'bg-teal-50 text-teal-700' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <i className={`${item.icon} text-lg`}></i>
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Desktop Sidebar Navigation */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <nav className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full px-4 py-3 text-sm font-medium rounded-lg text-left flex items-center gap-3 ${
                      activeTab === item.id ? 'bg-teal-50 text-teal-700' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <i className={`${item.icon} text-lg`}></i>
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'company' && (
              <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-6">Company Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                    <input
                      type="text"
                      defaultValue="BuildCo Construction"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      defaultValue="info@buildco.com"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      defaultValue="(415) 555-0100"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                    <textarea
                      defaultValue="123 Construction Ave, San Francisco, CA 94102"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                      rows={3}
                    />
                  </div>
                  <button className="w-full sm:w-auto px-6 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap">
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'budget' && (
              <div className="space-y-4 sm:space-y-6">
                {/* Overall Summary */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Overall Budget Summary</h2>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
                    <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Budget</p>
                      <p className="text-lg sm:text-2xl font-bold text-gray-900">{formatCurrency(totalBudget)}</p>
                    </div>
                    <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Spent</p>
                      <p className="text-lg sm:text-2xl font-bold text-orange-600">{formatCurrency(totalSpent)}</p>
                    </div>
                    <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs sm:text-sm text-gray-600 mb-1">Remaining</p>
                      <p className="text-lg sm:text-2xl font-bold text-green-600">{formatCurrency(totalRemaining)}</p>
                    </div>
                    <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                      <p className="text-xs sm:text-sm text-gray-600 mb-1">Budget Used</p>
                      <p className="text-lg sm:text-2xl font-bold text-gray-900">{overallPercentage}%</p>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600 font-medium">Overall Budget Usage</span>
                      <span className="text-gray-900 font-bold">{overallPercentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`h-3 rounded-full ${getProgressBarColor(overallPercentage)}`}
                        style={{ width: `${overallPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Project-by-Project Budget */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <h3 className="text-base sm:text-lg font-bold text-gray-900">Budget by Project</h3>
                    <span className="text-xs sm:text-sm text-gray-500">{projectBudgets.length} active projects</span>
                  </div>
                  <div className="space-y-4">
                    {projectBudgets.map((project) => {
                      const percentage = getPercentage(project.spent, project.totalBudget);
                      const remaining = project.totalBudget - project.spent;
                      return (
                        <div key={project.id} className="border border-gray-200 rounded-lg p-4 sm:p-5 hover:shadow-md transition-shadow">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm sm:text-base font-bold text-gray-900 mb-1">{project.name}</h4>
                              <p className="text-xs sm:text-sm text-gray-500">Client: {project.client}</p>
                            </div>
                            <span className={`px-2 sm:px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap self-start ${
                              project.status === 'On Track' ? 'bg-green-100 text-green-700' :
                              project.status === 'Almost Done' ? 'bg-teal-100 text-teal-700' :
                              'bg-orange-100 text-orange-700'
                            }`}>
                              {project.status}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4">
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Budget</p>
                              <p className="text-xs sm:text-sm font-bold text-gray-900">{formatCurrency(project.totalBudget)}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Spent</p>
                              <p className="text-xs sm:text-sm font-bold text-orange-600">{formatCurrency(project.spent)}</p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500 mb-1">Remaining</p>
                              <p className="text-xs sm:text-sm font-bold text-green-600">{formatCurrency(remaining)}</p>
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                              <span className="text-gray-600">Budget Usage</span>
                              <span className={`font-bold px-2 py-0.5 rounded ${getBudgetStatusColor(percentage)}`}>
                                {percentage}%
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full transition-all ${getProgressBarColor(percentage)}`}
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Budget Alerts */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Budget Alerts</h3>
                  <div className="space-y-3">
                    {projectBudgets
                      .filter(p => getPercentage(p.spent, p.totalBudget) >= 75)
                      .map(project => {
                        const percentage = getPercentage(project.spent, project.totalBudget);
                        const isWarning = percentage >= 90;
                        return (
                          <div key={project.id} className={`flex items-start gap-3 p-3 rounded-lg ${isWarning ? 'bg-red-50' : 'bg-orange-50'}`}>
                            <i className={`ri-alert-line text-lg mt-0.5 flex-shrink-0 ${isWarning ? 'text-red-600' : 'text-orange-600'}`}></i>
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm font-medium text-gray-900">
                                {project.name} {isWarning ? 'exceeding budget limit' : 'approaching budget limit'}
                              </p>
                              <p className="text-xs text-gray-600 mt-1">{percentage}% of allocated budget used</p>
                            </div>
                          </div>
                        );
                      })}
                    {projectBudgets
                      .filter(p => getPercentage(p.spent, p.totalBudget) < 75)
                      .slice(0, 2)
                      .map(project => {
                        const percentage = getPercentage(project.spent, project.totalBudget);
                        return (
                          <div key={project.id} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                            <i className="ri-checkbox-circle-line text-green-600 text-lg mt-0.5 flex-shrink-0"></i>
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm font-medium text-gray-900">{project.name} under budget</p>
                              <p className="text-xs text-gray-600 mt-1">{percentage}% of allocated budget used</p>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'team' && (
              <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Team Overview</h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
                  <div className="p-3 sm:p-4 bg-gray-50 rounded-lg text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">{teamOverview.totalMembers}</p>
                    <p className="text-xs sm:text-sm text-gray-600">Team Members</p>
                  </div>
                  <div className="p-3 sm:p-4 bg-gray-50 rounded-lg text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-teal-600 mb-1">{teamOverview.activeProjects}</p>
                    <p className="text-xs sm:text-sm text-gray-600">Active Projects</p>
                  </div>
                  <div className="p-3 sm:p-4 bg-gray-50 rounded-lg text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-green-600 mb-1">{teamOverview.completedTasks}</p>
                    <p className="text-xs sm:text-sm text-gray-600">Completed Tasks</p>
                  </div>
                  <div className="p-3 sm:p-4 bg-gray-50 rounded-lg text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-orange-600 mb-1">{teamOverview.pendingTasks}</p>
                    <p className="text-xs sm:text-sm text-gray-600">Pending Tasks</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 sm:p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="text-sm sm:text-base font-medium text-gray-900">Project Managers</p>
                      <p className="text-xs sm:text-sm text-gray-500">8 members</p>
                    </div>
                    <button className="text-teal-600 hover:text-teal-700 font-medium text-xs sm:text-sm whitespace-nowrap cursor-pointer">
                      View All
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-3 sm:p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="text-sm sm:text-base font-medium text-gray-900">Estimators</p>
                      <p className="text-xs sm:text-sm text-gray-500">6 members</p>
                    </div>
                    <button className="text-teal-600 hover:text-teal-700 font-medium text-xs sm:text-sm whitespace-nowrap cursor-pointer">
                      View All
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-3 sm:p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="text-sm sm:text-base font-medium text-gray-900">Construction Workers</p>
                      <p className="text-xs sm:text-sm text-gray-500">28 members</p>
                    </div>
                    <button className="text-teal-600 hover:text-teal-700 font-medium text-xs sm:text-sm whitespace-nowrap cursor-pointer">
                      View All
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-3 sm:p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="text-sm sm:text-base font-medium text-gray-900">Safety Officers</p>
                      <p className="text-xs sm:text-sm text-gray-500">6 members</p>
                    </div>
                    <button className="text-teal-600 hover:text-teal-700 font-medium text-xs sm:text-sm whitespace-nowrap cursor-pointer">
                      View All
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900">Users & Roles</h2>
                  <button className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap cursor-pointer">
                    Add User
                  </button>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 sm:p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="ri-shield-star-line text-teal-600"></i>
                      </div>
                      <div>
                        <p className="text-sm sm:text-base font-medium text-gray-900">Admin</p>
                        <p className="text-xs sm:text-sm text-gray-500">Full system access</p>
                      </div>
                    </div>
                    <span className="px-2 sm:px-3 py-1 text-xs font-medium bg-teal-100 text-teal-700 rounded-full whitespace-nowrap">
                      8 users
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 sm:p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="ri-user-star-line text-orange-600"></i>
                      </div>
                      <div>
                        <p className="text-sm sm:text-base font-medium text-gray-900">Manager</p>
                        <p className="text-xs sm:text-sm text-gray-500">Project management access</p>
                      </div>
                    </div>
                    <span className="px-2 sm:px-3 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded-full whitespace-nowrap">
                      12 users
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 sm:p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="ri-user-line text-gray-600"></i>
                      </div>
                      <div>
                        <p className="text-sm sm:text-base font-medium text-gray-900">Worker</p>
                        <p className="text-xs sm:text-sm text-gray-500">Limited access to assigned tasks</p>
                      </div>
                    </div>
                    <span className="px-2 sm:px-3 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full whitespace-nowrap">
                      28 users
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-6">Notification Preferences</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 sm:p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="text-sm sm:text-base font-medium text-gray-900">Email Notifications</p>
                      <p className="text-xs sm:text-sm text-gray-500">Receive updates via email</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-teal-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-3 sm:p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="text-sm sm:text-base font-medium text-gray-900">Task Updates</p>
                      <p className="text-xs sm:text-sm text-gray-500">Notify when tasks are updated</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-teal-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-3 sm:p-4 border border-gray-200 rounded-lg">
                    <div>
                      <p className="text-sm sm:text-base font-medium text-gray-900">Budget Alerts</p>
                      <p className="text-xs sm:text-sm text-gray-500">Alert when budget thresholds are reached</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-teal-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-500"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-6">Security Settings</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                      placeholder="Enter current password"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                      placeholder="Enter new password"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                      placeholder="Confirm new password"
                    />
                  </div>
                  <button className="w-full sm:w-auto px-6 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap cursor-pointer">
                    Update Password
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
