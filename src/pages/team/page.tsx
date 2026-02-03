
import { useState } from 'react';

export default function Team() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterRole, setFilterRole] = useState('all');
  const [showNewMemberModal, setShowNewMemberModal] = useState(false);
  const [newMember, setNewMember] = useState({
    name: '',
    role: 'Construction Worker',
    email: '',
    phone: '',
    responsibilities: ''
  });

  const [teamMembers, setTeamMembers] = useState([
    {
      id: 1,
      name: 'Carlos Reyes',
      role: 'Project Manager',
      email: 'carlos@buildco.com',
      phone: '(415) 555-0132',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20construction%20project%20manager%20portrait%20with%20hard%20hat%20confident%20smile%20on%20white%20background%20studio%20lighting&width=200&height=200&seq=team-pm1&orientation=squarish',
      activeProjects: 5,
      completedTasks: 142,
      status: 'active',
      joinDate: 'Jan 2023',
      responsibilities: 'Project oversight and client management'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Estimator',
      email: 'michael@buildco.com',
      phone: '(415) 555-0245',
      avatar: 'https://readdy.ai/api/search-image?query=construction%20estimator%20professional%20portrait%20with%20safety%20vest%20on%20white%20background%20studio%20lighting&width=200&height=200&seq=team-est1&orientation=squarish',
      activeProjects: 3,
      completedTasks: 98,
      status: 'active',
      joinDate: 'Mar 2023',
      responsibilities: 'Cost estimation and budget planning'
    },
    {
      id: 3,
      name: 'Sarah Johnson',
      role: 'Estimator',
      email: 'sarah@buildco.com',
      phone: '(415) 555-0367',
      avatar: 'https://readdy.ai/api/search-image?query=female%20construction%20estimator%20portrait%20with%20hard%20hat%20professional%20attire%20on%20white%20background%20studio%20lighting&width=200&height=200&seq=team-est2&orientation=squarish',
      activeProjects: 4,
      completedTasks: 115,
      status: 'active',
      joinDate: 'Feb 2023',
      responsibilities: 'Material cost analysis and vendor coordination'
    },
    {
      id: 4,
      name: 'James Wilson',
      role: 'Construction Worker',
      email: 'james@buildco.com',
      phone: '(415) 555-0489',
      avatar: 'https://readdy.ai/api/search-image?query=construction%20worker%20portrait%20with%20hard%20hat%20safety%20gear%20on%20white%20background%20studio%20lighting&width=200&height=200&seq=team-work1&orientation=squarish',
      activeProjects: 2,
      completedTasks: 87,
      status: 'active',
      joinDate: 'Apr 2023',
      responsibilities: 'On-site construction and installation work'
    },
    {
      id: 5,
      name: 'Robert Brown',
      role: 'Construction Worker',
      email: 'robert@buildco.com',
      phone: '(415) 555-0521',
      avatar: 'https://readdy.ai/api/search-image?query=skilled%20tradesman%20portrait%20with%20hard%20hat%20work%20clothes%20on%20white%20background%20studio%20lighting&width=200&height=200&seq=team-work2&orientation=squarish',
      activeProjects: 3,
      completedTasks: 102,
      status: 'active',
      joinDate: 'May 2023',
      responsibilities: 'Carpentry and finishing work'
    },
    {
      id: 6,
      name: 'David Lee',
      role: 'Construction Worker',
      email: 'david@buildco.com',
      phone: '(415) 555-0643',
      avatar: 'https://readdy.ai/api/search-image?query=construction%20technician%20portrait%20with%20safety%20vest%20hard%20hat%20on%20white%20background%20studio%20lighting&width=200&height=200&seq=team-work3&orientation=squarish',
      activeProjects: 2,
      completedTasks: 76,
      status: 'active',
      joinDate: 'Jun 2023',
      responsibilities: 'Equipment operation and maintenance'
    },
    {
      id: 7,
      name: 'Chris Parker',
      role: 'Site Manager',
      email: 'chris@buildco.com',
      phone: '(415) 555-0756',
      avatar: 'https://readdy.ai/api/search-image?query=construction%20site%20manager%20portrait%20with%20clipboard%20hard%20hat%20on%20white%20background%20professional%20studio%20lighting&width=200&height=200&seq=team-sm1&orientation=squarish',
      activeProjects: 4,
      completedTasks: 128,
      status: 'active',
      joinDate: 'Jan 2023',
      responsibilities: 'Site coordination and safety management'
    },
    {
      id: 8,
      name: 'Jennifer Martinez',
      role: 'Safety Officer',
      email: 'jennifer@buildco.com',
      phone: '(415) 555-0878',
      avatar: 'https://readdy.ai/api/search-image?query=female%20construction%20professional%20portrait%20with%20safety%20gear%20on%20white%20background%20studio%20lighting&width=200&height=200&seq=team-so1&orientation=squarish',
      activeProjects: 6,
      completedTasks: 156,
      status: 'active',
      joinDate: 'Feb 2023',
      responsibilities: 'Safety compliance and training'
    }
  ]);

  const filteredMembers = filterRole === 'all' 
    ? teamMembers 
    : teamMembers.filter(m => m.role.toLowerCase().replace(' ', '-') === filterRole);

  const handleAddMember = () => {
    if (!newMember.name || !newMember.email) {
      alert('Please fill in at least name and email');
      return;
    }

    const member = {
      id: teamMembers.length + 1,
      name: newMember.name,
      role: newMember.role,
      email: newMember.email,
      phone: newMember.phone || 'Not provided',
      avatar: 'https://readdy.ai/api/search-image?query=professional%20construction%20team%20member%20portrait%20with%20hard%20hat%20on%20white%20background%20studio%20lighting&width=200&height=200&seq=newmember&orientation=squarish',
      activeProjects: 0,
      completedTasks: 0,
      status: 'active',
      joinDate: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      responsibilities: newMember.responsibilities || 'To be assigned'
    };

    setTeamMembers([member, ...teamMembers]);
    setShowNewMemberModal(false);
    setNewMember({
      name: '',
      role: 'Construction Worker',
      email: '',
      phone: '',
      responsibilities: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4 sm:mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Team Management</h1>
            <p className="text-sm text-gray-500 mt-1">Manage your construction team members and their assignments</p>
          </div>
          <button 
            onClick={() => setShowNewMemberModal(true)}
            className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap flex items-center justify-center gap-2"
          >
            <i className="ri-user-add-line"></i>
            Add Member
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 -mx-4 sm:mx-0 px-4 sm:px-0">
            <button
              onClick={() => setFilterRole('all')}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap flex-shrink-0 ${
                filterRole === 'all' ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterRole('project-manager')}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap flex-shrink-0 ${
                filterRole === 'project-manager' ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Managers
            </button>
            <button
              onClick={() => setFilterRole('estimator')}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap flex-shrink-0 ${
                filterRole === 'estimator' ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Estimators
            </button>
            <button
              onClick={() => setFilterRole('construction-worker')}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap flex-shrink-0 ${
                filterRole === 'construction-worker' ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Workers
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredMembers.map((member) => (
              <div key={member.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-4 sm:p-6 text-center">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden mx-auto mb-4">
                    <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-xs sm:text-sm text-teal-600 font-medium mb-4">{member.role}</p>
                  
                  <div className="space-y-2 text-xs sm:text-sm text-gray-600 mb-4">
                    <div className="flex items-center justify-center gap-2">
                      <i className="ri-mail-line"></i>
                      <span className="text-xs truncate max-w-[150px]">{member.email}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <i className="ri-phone-line"></i>
                      <span>{member.phone}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4 pt-4 border-t border-gray-200">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Projects</p>
                      <p className="text-base sm:text-lg font-bold text-gray-900">{member.activeProjects}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Tasks</p>
                      <p className="text-base sm:text-lg font-bold text-gray-900">{member.completedTasks}</p>
                    </div>
                  </div>

                  <button className="w-full px-4 py-2 text-xs sm:text-sm font-medium text-teal-600 bg-teal-50 rounded-lg hover:bg-teal-100 whitespace-nowrap">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Member</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Role</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider hidden sm:table-cell">Contact</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Projects</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider hidden md:table-cell">Tasks</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Status</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredMembers.map((member) => (
                    <tr key={member.id} className="hover:bg-gray-50">
                      <td className="px-4 sm:px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden flex-shrink-0">
                            <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-gray-900 text-sm truncate">{member.name}</div>
                            <div className="text-xs text-gray-500">Joined {member.joinDate}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-gray-600">{member.role}</td>
                      <td className="px-4 sm:px-6 py-4 hidden sm:table-cell">
                        <div className="text-xs sm:text-sm text-gray-600">
                          <div className="truncate max-w-[150px]">{member.email}</div>
                          <div className="text-xs text-gray-500">{member.phone}</div>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-sm font-medium text-gray-900">{member.activeProjects}</td>
                      <td className="px-4 sm:px-6 py-4 text-sm font-medium text-gray-900 hidden md:table-cell">{member.completedTasks}</td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="px-2 sm:px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap bg-green-100 text-green-700">
                          Active
                        </span>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <button className="text-teal-500 hover:text-teal-600 font-medium text-sm whitespace-nowrap">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add New Member Modal */}
      {showNewMemberModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">Add New Team Member</h2>
              <button 
                onClick={() => setShowNewMemberModal(false)}
                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            <div className="p-4 sm:p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  value={newMember.name}
                  onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role *</label>
                <select
                  value={newMember.role}
                  onChange={(e) => setNewMember({...newMember, role: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                >
                  <option value="Project Manager">Project Manager</option>
                  <option value="Site Manager">Site Manager</option>
                  <option value="Estimator">Estimator</option>
                  <option value="Foreman">Foreman</option>
                  <option value="Construction Worker">Construction Worker</option>
                  <option value="Safety Officer">Safety Officer</option>
                  <option value="Equipment Operator">Equipment Operator</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  value={newMember.email}
                  onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={newMember.phone}
                  onChange={(e) => setNewMember({...newMember, phone: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="(555) 123-4567"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Responsibilities / Job Title</label>
                <textarea
                  value={newMember.responsibilities}
                  onChange={(e) => setNewMember({...newMember, responsibilities: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="Describe main responsibilities..."
                  rows={3}
                />
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                onClick={() => setShowNewMemberModal(false)}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleAddMember}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap"
              >
                Add Member
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
