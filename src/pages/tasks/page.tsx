
import { useState } from 'react';

export default function Tasks() {
  const [selectedTask, setSelectedTask] = useState<number | null>(1);
  const [showFilters, setShowFilters] = useState(false);
  const [showNewTaskModal, setShowNewTaskModal] = useState(false);
  const [showTaskList, setShowTaskList] = useState(true);
  const [newTask, setNewTask] = useState({
    title: '',
    assignedTo: '',
    dueDate: '',
    status: 'Active',
    priority: 'Medium'
  });

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Kitchen Door Installation - Kitchen Remodel',
      progress: 87,
      status: 'Active',
      priority: 'High',
      timeRange: '9:00 am - 4:00 pm',
      duration: '6-8 hours',
      startDate: '9 Feb, 2025',
      endDate: '10 Feb, 2025',
      projectManager: {
        name: 'Carlos Reyes',
        avatar: 'https://readdy.ai/api/search-image?query=professional%20construction%20project%20manager%20portrait%20with%20hard%20hat%20confident%20smile%20on%20white%20background%20studio%20lighting&width=100&height=100&seq=pm1&orientation=squarish'
      },
      estimators: [
        { name: 'Michael Chen', avatar: 'https://readdy.ai/api/search-image?query=construction%20estimator%20professional%20portrait%20with%20safety%20vest%20on%20white%20background%20studio%20lighting&width=100&height=100&seq=est1&orientation=squarish' },
        { name: 'Sarah Johnson', avatar: 'https://readdy.ai/api/search-image?query=female%20construction%20estimator%20portrait%20with%20hard%20hat%20professional%20attire%20on%20white%20background%20studio%20lighting&width=100&height=100&seq=est2&orientation=squarish' }
      ],
      workers: [
        { name: 'James Wilson', avatar: 'https://readdy.ai/api/search-image?query=construction%20worker%20portrait%20with%20hard%20hat%20safety%20gear%20on%20white%20background%20studio%20lighting&width=100&height=100&seq=work1&orientation=squarish' },
        { name: 'Robert Brown', avatar: 'https://readdy.ai/api/search-image?query=skilled%20tradesman%20portrait%20with%20hard%20hat%20work%20clothes%20on%20white%20background%20studio%20lighting&width=100&height=100&seq=work2&orientation=squarish' },
        { name: 'David Lee', avatar: 'https://readdy.ai/api/search-image?query=construction%20technician%20portrait%20with%20safety%20vest%20hard%20hat%20on%20white%20background%20studio%20lighting&width=100&height=100&seq=work3&orientation=squarish' }
      ],
      statementContact: {
        phone: '(415) 555-0132',
        email: 'carlos@buildco.com',
        address: '8500 Rossville Inglenook Street 98250'
      },
      notes: [
        'Integration with design team for layout finalization',
        'Scheduling and timeline management for project milestones',
        'Change order management and approval procedures'
      ],
      subtasks: [
        { id: 1, title: 'Take before pictures', completed: true },
        { id: 2, title: 'Complete the work', completed: true },
        { id: 3, title: 'Take after pictures', completed: false }
      ],
      completedCount: 20,
      totalCount: 23
    },
    {
      id: 2,
      title: 'Flooring Installation - Kitchen Remodel',
      progress: 56,
      status: 'Active',
      priority: 'Medium',
      timeRange: '8:00 am - 4:00 pm',
      duration: '6-8 hours',
      startDate: '9 Feb, 2025',
      endDate: '10 Feb, 2025',
      projectManager: {
        name: 'Chris Parker',
        avatar: 'https://readdy.ai/api/search-image?query=construction%20site%20manager%20portrait%20with%20clipboard%20hard%20hat%20on%20white%20background%20professional%20studio%20lighting&width=100&height=100&seq=pm2&orientation=squarish'
      },
      estimators: [
        { name: 'Jennifer Martinez', avatar: 'https://readdy.ai/api/search-image?query=female%20construction%20professional%20portrait%20with%20safety%20gear%20on%20white%20background%20studio%20lighting&width=100&height=100&seq=est3&orientation=squarish' }
      ],
      workers: [
        { name: 'Thomas Anderson', avatar: 'https://readdy.ai/api/search-image?query=flooring%20installer%20portrait%20with%20work%20gear%20on%20white%20background%20studio%20lighting&width=100&height=100&seq=work4&orientation=squarish' },
        { name: 'Kevin White', avatar: 'https://readdy.ai/api/search-image?query=construction%20craftsman%20portrait%20with%20hard%20hat%20on%20white%20background%20studio%20lighting&width=100&height=100&seq=work5&orientation=squarish' }
      ],
      statementContact: {
        phone: '(415) 555-0256',
        email: 'chris@buildco.com',
        address: '2215 John Daniel Drive South Bend 46619'
      },
      notes: [
        'Client requesting and installing new flooring requirements',
        'Automated email notifications and project progress',
        'Inventory and order management for materials',
        'Budgeting, invoicing, and payment processing'
      ],
      subtasks: [
        { id: 1, title: 'Take before pictures', completed: true },
        { id: 2, title: 'Complete the work', completed: false },
        { id: 3, title: 'Take after pictures', completed: false }
      ],
      completedCount: 10,
      totalCount: 18
    }
  ]);

  const currentTask = tasks.find(t => t.id === selectedTask);

  const handleCreateTask = () => {
    if (!newTask.title || !newTask.assignedTo) {
      alert('Please fill in task title and assigned user');
      return;
    }

    const task = {
      id: tasks.length + 1,
      title: newTask.title,
      progress: 0,
      status: newTask.status,
      priority: newTask.priority,
      timeRange: '9:00 am - 5:00 pm',
      duration: 'TBD',
      startDate: newTask.dueDate || 'TBD',
      endDate: newTask.dueDate || 'TBD',
      projectManager: {
        name: newTask.assignedTo,
        avatar: 'https://readdy.ai/api/search-image?query=professional%20construction%20manager%20portrait%20with%20hard%20hat%20on%20white%20background%20studio%20lighting&width=100&height=100&seq=newpm&orientation=squarish'
      },
      estimators: [],
      workers: [],
      statementContact: {
        phone: 'TBD',
        email: 'TBD',
        address: 'TBD'
      },
      notes: [],
      subtasks: [],
      completedCount: 0,
      totalCount: 0
    };

    setTasks([task, ...tasks]);
    setShowNewTaskModal(false);
    setNewTask({
      title: '',
      assignedTo: '',
      dueDate: '',
      status: 'Active',
      priority: 'Medium'
    });
  };

  const handleSelectTask = (taskId: number) => {
    setSelectedTask(taskId);
    // On mobile, hide task list when a task is selected
    if (window.innerWidth < 1024) {
      setShowTaskList(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => setShowTaskList(!showTaskList)}
          className="flex items-center gap-2 text-sm font-medium text-gray-700"
        >
          <i className={`ri-${showTaskList ? 'close' : 'menu'}-line text-lg`}></i>
          {showTaskList ? 'Close' : 'Task List'}
        </button>
        <button 
          onClick={() => setShowNewTaskModal(true)}
          className="w-8 h-8 flex items-center justify-center text-teal-500"
        >
          <i className="ri-add-line text-xl"></i>
        </button>
      </div>

      {/* Task List Sidebar */}
      <div className={`
        ${showTaskList ? 'block' : 'hidden'} lg:block
        w-full lg:w-96 bg-white border-r border-gray-200 flex flex-col
        ${showTaskList && !currentTask ? 'flex-1' : 'lg:flex-none'}
      `}>
        <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-200 hidden lg:block">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Task List</h2>
            <button 
              onClick={() => setShowNewTaskModal(true)}
              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600"
            >
              <i className="ri-add-line text-xl"></i>
            </button>
          </div>
          <div className="relative">
            <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
            <input
              type="text"
              placeholder="Search tasks..."
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {tasks.map((task) => (
            <div
              key={task.id}
              onClick={() => handleSelectTask(task.id)}
              className={`px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-200 cursor-pointer transition-colors ${
                selectedTask === task.id ? 'bg-teal-50 border-l-4 border-l-teal-500' : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center font-bold text-white text-sm sm:text-base ${
                    task.progress >= 80 ? 'bg-green-500' : task.progress >= 50 ? 'bg-orange-500' : 'bg-teal-500'
                  }`}>
                    {task.progress}%
                  </div>
                  <span className={`px-2 py-1 text-xs font-medium rounded whitespace-nowrap ${
                    task.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {task.priority}
                  </span>
                </div>
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-2 line-clamp-2">{task.title}</h3>
              <div className="text-xs text-gray-500 space-y-1">
                <div className="flex items-center gap-2">
                  <i className="ri-calendar-line"></i>
                  <span>{task.startDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="ri-time-line"></i>
                  <span>{task.timeRange} • {task.duration}</span>
                </div>
              </div>
              <div className="mt-3 text-xs text-gray-600">
                <span className="font-medium">{task.completedCount}/{task.totalCount} Complete</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Task Detail */}
      {currentTask && (
        <div className={`flex-1 overflow-y-auto ${showTaskList ? 'hidden lg:block' : 'block'}`}>
          {/* Back button for mobile */}
          <div className="lg:hidden bg-white border-b border-gray-200 px-4 py-3">
            <button
              onClick={() => setShowTaskList(true)}
              className="flex items-center gap-2 text-sm font-medium text-gray-700"
            >
              <i className="ri-arrow-left-line"></i>
              Back to Tasks
            </button>
          </div>

          <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center font-bold text-white text-lg sm:text-xl flex-shrink-0 ${
                  currentTask.progress >= 80 ? 'bg-green-500' : currentTask.progress >= 50 ? 'bg-orange-500' : 'bg-teal-500'
                }`}>
                  {currentTask.progress}%
                </div>
                <div className="min-w-0">
                  <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 line-clamp-2">{currentTask.title}</h1>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-2 text-xs sm:text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <i className="ri-calendar-line"></i>
                      {currentTask.startDate} - {currentTask.endDate}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded whitespace-nowrap ${
                      currentTask.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {currentTask.priority}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-lg">
                  <i className="ri-time-line text-lg"></i>
                </button>
                <button className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-lg">
                  <i className="ri-share-line text-lg"></i>
                </button>
                <button className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-lg">
                  <i className="ri-more-2-fill text-lg"></i>
                </button>
              </div>
            </div>
          </div>

          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
              {/* Main Content */}
              <div className="xl:col-span-2 space-y-4 sm:space-y-6">
                {/* Project Info */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-4">Project Info</h3>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4 text-sm">
                    <div>
                      <p className="text-gray-500 mb-1">Time Range</p>
                      <p className="font-medium text-gray-900">{currentTask.timeRange}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Duration</p>
                      <p className="font-medium text-gray-900">{currentTask.duration}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">Start Date</p>
                      <p className="font-medium text-gray-900">{currentTask.startDate}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 mb-1">End Date</p>
                      <p className="font-medium text-gray-900">{currentTask.endDate}</p>
                    </div>
                  </div>
                </div>

                {/* Team Members */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-4">Team Members</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-3">Project Manager</p>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden flex-shrink-0">
                          <img src={currentTask.projectManager.avatar} alt={currentTask.projectManager.name} className="w-full h-full object-cover" />
                        </div>
                        <span className="text-sm font-medium text-gray-900">{currentTask.projectManager.name}</span>
                      </div>
                    </div>

                    {currentTask.estimators.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-3">Estimators</p>
                        <div className="flex flex-wrap items-center gap-3">
                          {currentTask.estimators.map((estimator, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden flex-shrink-0">
                                <img src={estimator.avatar} alt={estimator.name} className="w-full h-full object-cover" />
                              </div>
                              <span className="text-sm font-medium text-gray-900">{estimator.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {currentTask.workers.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-3">Workers</p>
                        <div className="flex flex-wrap items-center gap-3">
                          {currentTask.workers.map((worker, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden flex-shrink-0">
                                <img src={worker.avatar} alt={worker.name} className="w-full h-full object-cover" />
                              </div>
                              <span className="text-sm font-medium text-gray-900">{worker.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Task Notes */}
                {currentTask.notes.length > 0 && (
                  <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                    <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-4">Task Notes</h3>
                    <ul className="space-y-2">
                      {currentTask.notes.map((note, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                          <i className="ri-checkbox-circle-fill text-teal-500 mt-0.5 flex-shrink-0"></i>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="xl:col-span-1 space-y-4 sm:space-y-6">
                {/* Subtasks */}
                {currentTask.subtasks.length > 0 && (
                  <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                    <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-4">Subtasks</h3>
                    <div className="space-y-3">
                      {currentTask.subtasks.map((subtask) => (
                        <label key={subtask.id} className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={subtask.completed}
                            className="w-5 h-5 rounded border-gray-300 text-teal-500 focus:ring-teal-500"
                            readOnly
                          />
                          <span className={`text-sm ${subtask.completed ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                            {subtask.title}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Contact Info */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-4">Statement Contact</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-2">
                      <i className="ri-phone-line text-gray-400 mt-0.5 flex-shrink-0"></i>
                      <span className="text-gray-900">{currentTask.statementContact.phone}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <i className="ri-mail-line text-gray-400 mt-0.5 flex-shrink-0"></i>
                      <span className="text-gray-900 break-all">{currentTask.statementContact.email}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <i className="ri-map-pin-line text-gray-400 mt-0.5 flex-shrink-0"></i>
                      <span className="text-gray-900">{currentTask.statementContact.address}</span>
                    </div>
                  </div>
                </div>

                {/* Progress */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 sm:p-6">
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-4">Progress</h3>
                  <div className="text-center">
                    <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full mx-auto flex items-center justify-center font-bold text-xl sm:text-2xl text-white mb-3 ${
                      currentTask.progress >= 80 ? 'bg-green-500' : currentTask.progress >= 50 ? 'bg-orange-500' : 'bg-teal-500'
                    }`}>
                      {currentTask.progress}%
                    </div>
                    <p className="text-sm text-gray-600">{currentTask.completedCount} of {currentTask.totalCount} tasks completed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Task Modal */}
      {showNewTaskModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">Add New Task</h2>
              <button 
                onClick={() => setShowNewTaskModal(false)}
                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Task Name *</label>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="Enter task name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Assigned To *</label>
                <input
                  type="text"
                  value={newTask.assignedTo}
                  onChange={(e) => setNewTask({...newTask, assignedTo: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="Enter team member name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                <input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={newTask.status}
                    onChange={(e) => setNewTask({...newTask, status: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  >
                    <option value="Active">Active</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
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
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                onClick={() => setShowNewTaskModal(false)}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateTask}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap"
              >
                Add Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
