
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Projects() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);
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

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Kitchen Door Installation',
      client: 'Residential Complex A',
      progress: 87,
      status: 'On Track',
      startDate: '15 Jan, 2025',
      dueDate: '9 Feb, 2025',
      budget: '$45,000',
      spent: '$39,150',
      team: 5,
      tasks: 23,
      completedTasks: 20,
      image: 'https://readdy.ai/api/search-image?query=modern%20kitchen%20renovation%20with%20white%20cabinets%20stainless%20steel%20appliances%20bright%20natural%20lighting%20clean%20minimalist%20design%20professional%20interior%20photography&width=400&height=300&seq=proj1&orientation=landscape'
    },
    {
      id: 2,
      name: 'Flooring Installation',
      client: 'Kitchen Remodel Project',
      progress: 56,
      status: 'In Progress',
      startDate: '22 Jan, 2025',
      dueDate: '15 Feb, 2025',
      budget: '$28,000',
      spent: '$15,680',
      team: 4,
      tasks: 18,
      completedTasks: 10,
      image: 'https://readdy.ai/api/search-image?query=hardwood%20floor%20installation%20in%20modern%20home%20with%20natural%20oak%20planks%20bright%20lighting%20clean%20professional%20construction%20photography&width=400&height=300&seq=proj2&orientation=landscape'
    },
    {
      id: 3,
      name: 'Electrical Wiring',
      client: 'Office Building Renovation',
      progress: 92,
      status: 'Almost Done',
      startDate: '8 Jan, 2025',
      dueDate: '5 Feb, 2025',
      budget: '$62,000',
      spent: '$57,040',
      team: 6,
      tasks: 15,
      completedTasks: 14,
      image: 'https://readdy.ai/api/search-image?query=electrical%20wiring%20installation%20in%20commercial%20building%20with%20modern%20cable%20management%20professional%20lighting%20clean%20construction%20site%20photography&width=400&height=300&seq=proj3&orientation=landscape'
    },
    {
      id: 4,
      name: 'Bathroom Renovation',
      client: 'Luxury Apartment 5B',
      progress: 34,
      status: 'In Progress',
      startDate: '28 Jan, 2025',
      dueDate: '25 Feb, 2025',
      budget: '$38,000',
      spent: '$12,920',
      team: 4,
      tasks: 21,
      completedTasks: 7,
      image: 'https://readdy.ai/api/search-image?query=luxury%20bathroom%20renovation%20with%20marble%20tiles%20modern%20fixtures%20elegant%20design%20bright%20natural%20lighting%20professional%20interior%20photography&width=400&height=300&seq=proj4&orientation=landscape'
    },
    {
      id: 5,
      name: 'HVAC System Installation',
      client: 'Commercial Plaza',
      progress: 68,
      status: 'On Track',
      startDate: '12 Jan, 2025',
      dueDate: '18 Feb, 2025',
      budget: '$95,000',
      spent: '$64,600',
      team: 7,
      tasks: 19,
      completedTasks: 13,
      image: 'https://readdy.ai/api/search-image?query=modern%20HVAC%20system%20installation%20in%20commercial%20building%20with%20ductwork%20and%20equipment%20professional%20construction%20photography%20clean%20lighting&width=400&height=300&seq=proj5&orientation=landscape'
    },
    {
      id: 6,
      name: 'Roofing Replacement',
      client: 'Suburban Home',
      progress: 45,
      status: 'In Progress',
      startDate: '20 Jan, 2025',
      dueDate: '28 Feb, 2025',
      budget: '$52,000',
      spent: '$23,400',
      team: 5,
      tasks: 16,
      completedTasks: 7,
      image: 'https://readdy.ai/api/search-image?query=residential%20roof%20replacement%20with%20new%20shingles%20construction%20workers%20on%20site%20blue%20sky%20professional%20construction%20photography&width=400&height=300&seq=proj6&orientation=landscape'
    }
  ]);

  const filteredProjects = filterStatus === 'all' 
    ? projects 
    : projects.filter(p => p.status.toLowerCase().replace(' ', '-') === filterStatus);

  const handleCreateProject = () => {
    if (!newProject.name || !newProject.client) {
      alert('Please fill in at least project name and client');
      return;
    }

    const project = {
      id: projects.length + 1,
      name: newProject.name,
      client: newProject.client,
      progress: 0,
      status: newProject.status,
      startDate: newProject.startDate || 'TBD',
      dueDate: newProject.endDate || 'TBD',
      budget: newProject.budget || '$0',
      spent: '$0',
      team: 0,
      tasks: 0,
      completedTasks: 0,
      image: 'https://readdy.ai/api/search-image?query=construction%20site%20with%20modern%20building%20equipment%20professional%20photography%20bright%20daylight%20clean%20organized%20workspace&width=400&height=300&seq=newproj&orientation=landscape'
    };

    setProjects([project, ...projects]);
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4 sm:mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Projects</h1>
            <p className="text-sm text-gray-500 mt-1">Manage and track all your construction projects</p>
          </div>
          <button 
            onClick={() => setShowNewProjectModal(true)}
            className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap flex items-center justify-center gap-2"
          >
            <i className="ri-add-line"></i>
            New Project
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 -mx-4 sm:mx-0 px-4 sm:px-0">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap flex-shrink-0 ${
                filterStatus === 'all' ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterStatus('on-track')}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap flex-shrink-0 ${
                filterStatus === 'on-track' ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              On Track
            </button>
            <button
              onClick={() => setFilterStatus('in-progress')}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap flex-shrink-0 ${
                filterStatus === 'in-progress' ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              In Progress
            </button>
            <button
              onClick={() => setFilterStatus('almost-done')}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap flex-shrink-0 ${
                filterStatus === 'almost-done' ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Almost Done
            </button>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              onClick={() => setViewMode('grid')}
              className={`w-9 h-9 flex items-center justify-center rounded-lg ${
                viewMode === 'grid' ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <i className="ri-grid-line"></i>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`w-9 h-9 flex items-center justify-center rounded-lg ${
                viewMode === 'list' ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <i className="ri-list-check"></i>
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="w-full h-40 sm:h-48 overflow-hidden">
                  <img src={project.image} alt={project.name} className="w-full h-full object-cover object-top" />
                </div>
                <div className="p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-1 truncate">{project.name}</h3>
                      <p className="text-xs sm:text-sm text-gray-500 truncate">{project.client}</p>
                    </div>
                    <span className={`px-2 sm:px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap flex-shrink-0 ${
                      project.status === 'On Track' ? 'bg-green-100 text-green-700' :
                      project.status === 'Almost Done' ? 'bg-teal-100 text-teal-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {project.status}
                    </span>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
                      <span className="text-gray-600">Progress</span>
                      <span className="text-gray-900 font-bold">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-teal-500 h-2 rounded-full"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4 text-xs sm:text-sm">
                    <div>
                      <p className="text-gray-500 mb-1">Budget</p>
                      <p className="font-bold text-gray-900">{project.budget}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Due Date</p>
                      <p className="font-bold text-gray-900">{project.dueDate}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <i className="ri-team-line"></i>
                        {project.team}
                      </span>
                      <span className="flex items-center gap-1">
                        <i className="ri-task-line"></i>
                        {project.completedTasks}/{project.tasks}
                      </span>
                    </div>
                    <Link to={`/tasks?project=${project.id}`} className="text-teal-500 hover:text-teal-600 font-medium text-xs sm:text-sm whitespace-nowrap">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Project</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Client</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Progress</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Due Date</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Budget</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredProjects.map((project) => (
                    <tr key={project.id} className="hover:bg-gray-50">
                      <td className="px-4 sm:px-6 py-4">
                        <div className="font-bold text-gray-900 text-sm">{project.name}</div>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-sm text-gray-600">{project.client}</td>
                      <td className="px-4 sm:px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-20 sm:w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-teal-500 h-2 rounded-full"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-gray-900">{project.progress}%</span>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className={`px-2 sm:px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap ${
                          project.status === 'On Track' ? 'bg-green-100 text-green-700' :
                          project.status === 'Almost Done' ? 'bg-teal-100 text-teal-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {project.status}
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-sm text-gray-600">{project.dueDate}</td>
                      <td className="px-4 sm:px-6 py-4 text-sm font-medium text-gray-900">{project.budget}</td>
                      <td className="px-4 sm:px-6 py-4">
                        <Link to={`/tasks?project=${project.id}`} className="text-teal-500 hover:text-teal-600 font-medium text-sm whitespace-nowrap">
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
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
    </div>
  );
}
