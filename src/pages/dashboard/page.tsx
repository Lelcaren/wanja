
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [selectedProject, setSelectedProject] = useState('all');
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showNewTaskModal, setShowNewTaskModal] = useState(false);
  const [showUploadDocModal, setShowUploadDocModal] = useState(false);
  const [showInviteMemberModal, setShowInviteMemberModal] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    client: '',
    location: '',
    startDate: '',
    endDate: '',
    budget: '',
    status: 'In Progress',
    image: null as File | null
  });
  const [newTask, setNewTask] = useState({
    name: '',
    assignee: '',
    dueDate: '',
    status: 'Pending',
    priority: 'Medium',
    project: ''
  });
  const [newDocument, setNewDocument] = useState({
    name: '',
    type: 'Blueprint',
    project: '',
    file: null as File | null
  });
  const [newMember, setNewMember] = useState({
    name: '',
    email: '',
    role: 'Worker',
    message: ''
  });
  const [filterOptions, setFilterOptions] = useState({
    status: 'all',
    sortBy: 'date',
    client: ''
  });

  const stats = [
    { label: 'Total Projects', value: '24', change: '+12%', icon: 'ri-building-line', color: 'bg-teal-500' },
    { label: 'Active Tasks', value: '156', change: '+8%', icon: 'ri-task-line', color: 'bg-orange-500' },
    { label: 'Team Members', value: '48', change: '+5%', icon: 'ri-team-line', color: 'bg-indigo-500' },
    { label: 'Completed', value: '89%', change: '+3%', icon: 'ri-checkbox-circle-line', color: 'bg-green-500' }
  ];

  const [recentProjects, setRecentProjects] = useState([
    {
      id: 1,
      name: 'Kitchen Door Installation - Kitchen Remodel',
      progress: 87,
      status: 'On Track',
      dueDate: '9 Feb, 2025',
      team: ['https://readdy.ai/api/search-image?query=professional%20construction%20worker%20portrait%20with%20hard%20hat%20safety%20vest%20on%20white%20background%20studio%20lighting&width=100&height=100&seq=team1&orientation=squarish', 'https://readdy.ai/api/search-image?query=female%20construction%20engineer%20portrait%20with%20hard%20hat%20professional%20attire%20on%20white%20background%20studio%20lighting&width=100&height=100&seq=team2&orientation=squarish'],
      tasks: 23,
      completedTasks: 20
    },
    {
      id: 2,
      name: 'Flooring Installation - Kitchen Remodel',
      progress: 56,
      status: 'In Progress',
      dueDate: '15 Feb, 2025',
      team: ['https://readdy.ai/api/search-image?query=construction%20site%20manager%20portrait%20with%20hard%20hat%20clipboard%20on%20white%20background%20professional%20studio%20lighting&width=100&height=100&seq=team3&orientation=squarish', 'https://readdy.ai/api/search-image?query=construction%20foreman%20portrait%20with%20safety%20gear%20hard%20hat%20on%20white%20background%20studio%20lighting&width=100&height=100&seq=team4&orientation=squarish'],
      tasks: 18,
      completedTasks: 10
    },
    {
      id: 3,
      name: 'Electrical Wiring - Office Building',
      progress: 92,
      status: 'Almost Done',
      dueDate: '5 Feb, 2025',
      team: ['https://readdy.ai/api/search-image?query=electrician%20portrait%20with%20hard%20hat%20safety%20vest%20on%20white%20background%20professional%20studio%20lighting&width=100&height=100&seq=team5&orientation=squarish'],
      tasks: 15,
      completedTasks: 14
    }
  ]);

  const upcomingMilestones = [
    { title: 'Foundation Inspection', project: 'Residential Complex A', date: '2 Feb, 2025', priority: 'high' },
    { title: 'Plumbing Rough-in Complete', project: 'Kitchen Remodel', date: '8 Feb, 2025', priority: 'medium' },
    { title: 'Drywall Installation Start', project: 'Office Building', date: '12 Feb, 2025', priority: 'low' },
    { title: 'Final Walkthrough', project: 'Bathroom Renovation', date: '18 Feb, 2025', priority: 'high' }
  ];

  const handleCreateProject = () => {
    if (!newProject.name || !newProject.client) {
      alert('Please fill in at least project name and client');
      return;
    }

    const project = {
      id: recentProjects.length + 1,
      name: newProject.name,
      progress: 0,
      status: newProject.status,
      dueDate: newProject.endDate || 'TBD',
      team: [],
      tasks: 0,
      completedTasks: 0
    };

    setRecentProjects([project, ...recentProjects]);
    setShowNewProjectModal(false);
    setNewProject({
      name: '',
      client: '',
      location: '',
      startDate: '',
      endDate: '',
      budget: '',
      status: 'In Progress',
      image: null
    });
  };

  const handleApplyFilter = () => {
    setShowFilterModal(false);
  };

  const handleCreateTask = () => {
    if (!newTask.name) {
      return;
    }
    setShowNewTaskModal(false);
    setNewTask({
      name: '',
      assignee: '',
      dueDate: '',
      status: 'Pending',
      priority: 'Medium',
      project: ''
    });
  };

  const handleUploadDocument = () => {
    if (!newDocument.name) {
      return;
    }
    setShowUploadDocModal(false);
    setNewDocument({
      name: '',
      type: 'Blueprint',
      project: '',
      file: null
    });
  };

  const handleInviteMember = () => {
    if (!newMember.email) {
      return;
    }
    setShowInviteMemberModal(false);
    setNewMember({
      name: '',
      email: '',
      role: 'Worker',
      message: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Dashboard Overview</h1>
            <p className="text-sm text-gray-500 mt-1">Welcome back! Here's what's happening with your projects today.</p>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button 
              onClick={() => setShowFilterModal(true)}
              className="flex-1 sm:flex-none px-3 sm:px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 whitespace-nowrap flex items-center justify-center gap-2"
            >
              <i className="ri-filter-line"></i>
              <span className="hidden sm:inline">Filter</span>
            </button>
            <button 
              onClick={() => setShowNewProjectModal(true)}
              className="flex-1 sm:flex-none px-3 sm:px-4 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap flex items-center justify-center gap-2"
            >
              <i className="ri-add-line"></i>
              <span>New Project</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-4 sm:p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium text-gray-500 truncate">{stat.label}</p>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mt-1 sm:mt-2">{stat.value}</h3>
                  <p className="text-xs sm:text-sm text-green-600 mt-1 sm:mt-2 flex items-center gap-1">
                    <i className="ri-arrow-up-line"></i>
                    <span className="hidden sm:inline">{stat.change} from last month</span>
                    <span className="sm:hidden">{stat.change}</span>
                  </p>
                </div>
                <div className={`${stat.color} w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <i className={`${stat.icon} text-white text-lg sm:text-xl`}></i>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
          {/* Recent Projects */}
          <div className="xl:col-span-2">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-base sm:text-lg font-bold text-gray-900">Recent Projects</h2>
                <Link to="/projects" className="text-sm font-medium text-teal-500 hover:text-teal-600 whitespace-nowrap">
                  View All
                </Link>
              </div>
              <div className="p-4 sm:p-6 space-y-4">
                {recentProjects.map((project) => (
                  <div key={project.id} className="border border-gray-200 rounded-lg p-4 sm:p-5 hover:shadow-md transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-2 line-clamp-2">{project.name}</h3>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <i className="ri-calendar-line"></i>
                            Due: {project.dueDate}
                          </span>
                          <span className="flex items-center gap-1">
                            <i className="ri-task-line"></i>
                            {project.completedTasks}/{project.tasks} Tasks
                          </span>
                        </div>
                      </div>
                      <span className={`px-2 sm:px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap self-start ${
                        project.status === 'On Track' ? 'bg-green-100 text-green-700' :
                        project.status === 'Almost Done' ? 'bg-teal-100 text-teal-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    
                    <div className="mb-3">
                      <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                        <span className="text-gray-600 font-medium">Progress</span>
                        <span className="text-gray-900 font-bold">{project.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-teal-500 h-2 rounded-full transition-all"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center -space-x-2">
                        {project.team.map((member, idx) => (
                          <div key={idx} className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white overflow-hidden">
                            <img src={member} alt="Team member" className="w-full h-full object-cover" />
                          </div>
                        ))}
                        {project.team.length > 3 && (
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">
                            +{project.team.length - 3}
                          </div>
                        )}
                      </div>
                      <button className="text-gray-400 hover:text-gray-600 w-8 h-8 flex items-center justify-center">
                        <i className="ri-more-2-fill text-lg"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="xl:col-span-1 space-y-4 sm:space-y-6">
            {/* Upcoming Milestones */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
                <h2 className="text-base sm:text-lg font-bold text-gray-900">Upcoming Milestones</h2>
              </div>
              <div className="p-4 sm:p-6 space-y-4">
                {upcomingMilestones.map((milestone, index) => (
                  <div key={index} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                    <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                      milestone.priority === 'high' ? 'bg-red-500' :
                      milestone.priority === 'medium' ? 'bg-orange-500' :
                      'bg-green-500'
                    }`}></div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-gray-900 mb-1">{milestone.title}</h4>
                      <p className="text-xs text-gray-500 mb-2 truncate">{milestone.project}</p>
                      <div className="flex items-center gap-1 text-xs text-gray-600">
                        <i className="ri-calendar-line"></i>
                        {milestone.date}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
                <h2 className="text-base sm:text-lg font-bold text-gray-900">Quick Actions</h2>
              </div>
              <div className="p-4 sm:p-6 space-y-3">
                <button 
                  onClick={() => setShowNewTaskModal(true)}
                  className="w-full px-4 py-3 text-sm font-medium text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 whitespace-nowrap flex items-center gap-3 cursor-pointer"
                >
                  <i className="ri-add-circle-line text-lg"></i>
                  Create New Task
                </button>
                <button 
                  onClick={() => setShowUploadDocModal(true)}
                  className="w-full px-4 py-3 text-sm font-medium text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 whitespace-nowrap flex items-center gap-3 cursor-pointer"
                >
                  <i className="ri-file-upload-line text-lg"></i>
                  Upload Document
                </button>
                <button 
                  onClick={() => setShowInviteMemberModal(true)}
                  className="w-full px-4 py-3 text-sm font-medium text-gray-700 bg-gray-50 rounded-lg hover:bg-gray-100 whitespace-nowrap flex items-center gap-3 cursor-pointer"
                >
                  <i className="ri-user-add-line text-lg"></i>
                  Invite Team Member
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* New Project Modal */}
      {showNewProjectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">Create New Project</h2>
              <button 
                onClick={() => setShowNewProjectModal(false)}
                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project Name *</label>
                <input
                  type="text"
                  value={newProject.name}
                  onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="Enter project name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Client Name *</label>
                <input
                  type="text"
                  value={newProject.client}
                  onChange={(e) => setNewProject({...newProject, client: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="Enter client name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={newProject.location}
                  onChange={(e) => setNewProject({...newProject, location: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="Enter project location"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                  <input
                    type="date"
                    value={newProject.startDate}
                    onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                  <input
                    type="date"
                    value={newProject.endDate}
                    onChange={(e) => setNewProject({...newProject, endDate: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Budget</label>
                <input
                  type="text"
                  value={newProject.budget}
                  onChange={(e) => setNewProject({...newProject, budget: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="$0.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={newProject.status}
                  onChange={(e) => setNewProject({...newProject, status: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                >
                  <option value="In Progress">In Progress</option>
                  <option value="On Track">On Track</option>
                  <option value="Almost Done">Almost Done</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project Image</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center hover:border-teal-500 transition-colors cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setNewProject({...newProject, image: e.target.files?.[0] || null})}
                    className="hidden"
                    id="project-image-upload"
                  />
                  <label htmlFor="project-image-upload" className="cursor-pointer">
                    <i className="ri-image-add-line text-3xl sm:text-4xl text-gray-400 mb-2 block"></i>
                    <p className="text-sm text-gray-600 mb-1">
                      {newProject.image ? newProject.image.name : 'Click to upload project image'}
                    </p>
                    <p className="text-xs text-gray-400">PNG, JPG, JPEG up to 10MB</p>
                  </label>
                </div>
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                onClick={() => setShowNewProjectModal(false)}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateProject}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap"
              >
                Create Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filter Modal */}
      {showFilterModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">Filter Projects</h2>
              <button 
                onClick={() => setShowFilterModal(false)}
                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={filterOptions.status}
                  onChange={(e) => setFilterOptions({...filterOptions, status: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="in-progress">In Progress</option>
                  <option value="on-track">On Track</option>
                  <option value="almost-done">Almost Done</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                <select
                  value={filterOptions.sortBy}
                  onChange={(e) => setFilterOptions({...filterOptions, sortBy: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                >
                  <option value="date">Date</option>
                  <option value="progress">Progress</option>
                  <option value="name">Name</option>
                  <option value="client">Client</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Client</label>
                <input
                  type="text"
                  value={filterOptions.client}
                  onChange={(e) => setFilterOptions({...filterOptions, client: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="Filter by client name"
                />
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                onClick={() => setShowFilterModal(false)}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleApplyFilter}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Task Modal */}
      {showNewTaskModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">Create New Task</h2>
              <button 
                onClick={() => setShowNewTaskModal(false)}
                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 cursor-pointer"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Task Name *</label>
                <input
                  type="text"
                  value={newTask.name}
                  onChange={(e) => setNewTask({...newTask, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="Enter task name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Assign To</label>
                <select
                  value={newTask.assignee}
                  onChange={(e) => setNewTask({...newTask, assignee: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                >
                  <option value="">Select team member</option>
                  <option value="John Smith">John Smith</option>
                  <option value="Sarah Johnson">Sarah Johnson</option>
                  <option value="Mike Davis">Mike Davis</option>
                  <option value="Emily Chen">Emily Chen</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project</label>
                <select
                  value={newTask.project}
                  onChange={(e) => setNewTask({...newTask, project: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                >
                  <option value="">Select project</option>
                  <option value="Kitchen Remodel">Kitchen Remodel</option>
                  <option value="Office Building">Office Building</option>
                  <option value="Bathroom Renovation">Bathroom Renovation</option>
                </select>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                  <input
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({...newTask, priority: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={newTask.status}
                  onChange={(e) => setNewTask({...newTask, status: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                onClick={() => setShowNewTaskModal(false)}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 whitespace-nowrap cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateTask}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap cursor-pointer"
              >
                Create Task
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Document Modal */}
      {showUploadDocModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">Upload Document</h2>
              <button 
                onClick={() => setShowUploadDocModal(false)}
                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 cursor-pointer"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Document Name *</label>
                <input
                  type="text"
                  value={newDocument.name}
                  onChange={(e) => setNewDocument({...newDocument, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="Enter document name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Document Type</label>
                <select
                  value={newDocument.type}
                  onChange={(e) => setNewDocument({...newDocument, type: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                >
                  <option value="Blueprint">Blueprint</option>
                  <option value="Report">Report</option>
                  <option value="Invoice">Invoice</option>
                  <option value="Contract">Contract</option>
                  <option value="Permit">Permit</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Associated Project</label>
                <select
                  value={newDocument.project}
                  onChange={(e) => setNewDocument({...newDocument, project: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                >
                  <option value="">Select project (optional)</option>
                  <option value="Kitchen Remodel">Kitchen Remodel</option>
                  <option value="Office Building">Office Building</option>
                  <option value="Bathroom Renovation">Bathroom Renovation</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Upload File</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 sm:p-8 text-center hover:border-teal-500 transition-colors cursor-pointer">
                  <input
                    type="file"
                    onChange={(e) => setNewDocument({...newDocument, file: e.target.files?.[0] || null})}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <i className="ri-upload-cloud-2-line text-3xl sm:text-4xl text-gray-400 mb-3 block"></i>
                    <p className="text-sm text-gray-600 mb-1">
                      {newDocument.file ? newDocument.file.name : 'Click to upload or drag and drop'}
                    </p>
                    <p className="text-xs text-gray-400">PDF, DOC, XLS, PNG, JPG up to 10MB</p>
                  </label>
                </div>
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                onClick={() => setShowUploadDocModal(false)}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 whitespace-nowrap cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleUploadDocument}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap cursor-pointer"
              >
                Upload Document
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invite Team Member Modal */}
      {showInviteMemberModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">Invite Team Member</h2>
              <button 
                onClick={() => setShowInviteMemberModal(false)}
                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 cursor-pointer"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={newMember.name}
                  onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  value={newMember.email}
                  onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="Enter email address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <select
                  value={newMember.role}
                  onChange={(e) => setNewMember({...newMember, role: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                >
                  <option value="Worker">Worker</option>
                  <option value="Foreman">Foreman</option>
                  <option value="Manager">Manager</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Personal Message (Optional)</label>
                <textarea
                  value={newMember.message}
                  onChange={(e) => setNewMember({...newMember, message: e.target.value.slice(0, 500)})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 resize-none text-sm"
                  rows={3}
                  placeholder="Add a personal message to the invitation..."
                  maxLength={500}
                />
                <p className="text-xs text-gray-400 mt-1">{newMember.message.length}/500 characters</p>
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                onClick={() => setShowInviteMemberModal(false)}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 whitespace-nowrap cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleInviteMember}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap cursor-pointer"
              >
                Send Invitation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
