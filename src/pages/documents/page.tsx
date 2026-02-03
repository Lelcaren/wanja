
import { useState } from 'react';

export default function Documents() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filterType, setFilterType] = useState('all');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [newDocument, setNewDocument] = useState({
    name: '',
    type: 'Blueprint',
    project: '',
    uploadedBy: 'Admin User'
  });

  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: 'Kitchen Remodel Blueprint.pdf',
      type: 'Blueprint',
      size: '2.4 MB',
      uploadedBy: 'Carlos Reyes',
      uploadDate: '28 Jan, 2025',
      project: 'Kitchen Door Installation',
      icon: 'ri-file-pdf-line',
      color: 'text-red-500'
    },
    {
      id: 2,
      name: 'Safety Inspection Report.pdf',
      type: 'Report',
      size: '1.8 MB',
      uploadedBy: 'Jennifer Martinez',
      uploadDate: '27 Jan, 2025',
      project: 'Office Building Renovation',
      icon: 'ri-file-pdf-line',
      color: 'text-red-500'
    },
    {
      id: 3,
      name: 'Material Invoice - Jan 2025.xlsx',
      type: 'Invoice',
      size: '456 KB',
      uploadedBy: 'Michael Chen',
      uploadDate: '26 Jan, 2025',
      project: 'Flooring Installation',
      icon: 'ri-file-excel-line',
      color: 'text-green-600'
    },
    {
      id: 4,
      name: 'Project Timeline.xlsx',
      type: 'Schedule',
      size: '892 KB',
      uploadedBy: 'Chris Parker',
      uploadDate: '25 Jan, 2025',
      project: 'Kitchen Door Installation',
      icon: 'ri-file-excel-line',
      color: 'text-green-600'
    },
    {
      id: 5,
      name: 'Site Photos - Week 4.zip',
      type: 'Photos',
      size: '15.2 MB',
      uploadedBy: 'James Wilson',
      uploadDate: '24 Jan, 2025',
      project: 'Electrical Wiring',
      icon: 'ri-file-zip-line',
      color: 'text-orange-500'
    },
    {
      id: 6,
      name: 'Contract Agreement.pdf',
      type: 'Contract',
      size: '3.1 MB',
      uploadedBy: 'Sarah Johnson',
      uploadDate: '23 Jan, 2025',
      project: 'Bathroom Renovation',
      icon: 'ri-file-pdf-line',
      color: 'text-red-500'
    },
    {
      id: 7,
      name: 'Equipment Checklist.docx',
      type: 'Checklist',
      size: '124 KB',
      uploadedBy: 'Robert Brown',
      uploadDate: '22 Jan, 2025',
      project: 'HVAC System Installation',
      icon: 'ri-file-word-line',
      color: 'text-blue-600'
    },
    {
      id: 8,
      name: 'Budget Analysis Q1.xlsx',
      type: 'Financial',
      size: '678 KB',
      uploadedBy: 'Carlos Reyes',
      uploadDate: '21 Jan, 2025',
      project: 'All Projects',
      icon: 'ri-file-excel-line',
      color: 'text-green-600'
    }
  ]);

  const filteredDocuments = filterType === 'all' 
    ? documents 
    : documents.filter(d => d.type.toLowerCase() === filterType);

  const getIconAndColor = (type: string) => {
    const typeMap: Record<string, { icon: string; color: string }> = {
      'Blueprint': { icon: 'ri-file-pdf-line', color: 'text-red-500' },
      'Report': { icon: 'ri-file-pdf-line', color: 'text-red-500' },
      'Invoice': { icon: 'ri-file-excel-line', color: 'text-green-600' },
      'Schedule': { icon: 'ri-file-excel-line', color: 'text-green-600' },
      'Photos': { icon: 'ri-file-zip-line', color: 'text-orange-500' },
      'Contract': { icon: 'ri-file-pdf-line', color: 'text-red-500' },
      'Checklist': { icon: 'ri-file-word-line', color: 'text-blue-600' },
      'Financial': { icon: 'ri-file-excel-line', color: 'text-green-600' }
    };
    return typeMap[type] || { icon: 'ri-file-line', color: 'text-gray-500' };
  };

  const handleUploadDocument = () => {
    if (!newDocument.name || !newDocument.project) {
      alert('Please fill in document name and associated project');
      return;
    }

    const { icon, color } = getIconAndColor(newDocument.type);
    const doc = {
      id: documents.length + 1,
      name: newDocument.name,
      type: newDocument.type,
      size: 'Pending',
      uploadedBy: newDocument.uploadedBy,
      uploadDate: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
      project: newDocument.project,
      icon,
      color
    };

    setDocuments([doc, ...documents]);
    setShowUploadModal(false);
    setNewDocument({
      name: '',
      type: 'Blueprint',
      project: '',
      uploadedBy: 'Admin User'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4 sm:mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Document Management</h1>
            <p className="text-sm text-gray-500 mt-1">Store and manage all your project documents in one place</p>
          </div>
          <button 
            onClick={() => setShowUploadModal(true)}
            className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap flex items-center justify-center gap-2"
          >
            <i className="ri-upload-line"></i>
            Upload Document
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 -mx-4 sm:mx-0 px-4 sm:px-0">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap flex-shrink-0 ${
                filterType === 'all' ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilterType('blueprint')}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap flex-shrink-0 ${
                filterType === 'blueprint' ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Blueprints
            </button>
            <button
              onClick={() => setFilterType('report')}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap flex-shrink-0 ${
                filterType === 'report' ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Reports
            </button>
            <button
              onClick={() => setFilterType('invoice')}
              className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap flex-shrink-0 ${
                filterType === 'invoice' ? 'bg-teal-500 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Invoices
            </button>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <div className="relative hidden sm:block">
              <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
              <input
                type="text"
                placeholder="Search documents..."
                className="pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 w-48"
              />
            </div>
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

        {/* Mobile Search */}
        <div className="relative mt-4 sm:hidden">
          <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input
            type="text"
            placeholder="Search documents..."
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredDocuments.map((doc) => (
              <div key={doc.id} className="bg-white rounded-xl border border-gray-200 p-4 sm:p-5 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gray-50 flex items-center justify-center ${doc.color}`}>
                    <i className={`${doc.icon} text-xl sm:text-2xl`}></i>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600 w-8 h-8 flex items-center justify-center">
                    <i className="ri-more-2-fill"></i>
                  </button>
                </div>
                
                <h3 className="text-xs sm:text-sm font-bold text-gray-900 mb-2 line-clamp-2">{doc.name}</h3>
                <p className="text-xs text-gray-500 mb-3 truncate">{doc.project}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-600 mb-3">
                  <span>{doc.size}</span>
                  <span className="px-2 py-1 bg-gray-100 rounded text-gray-700">{doc.type}</span>
                </div>

                <div className="pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="truncate max-w-[100px]">{doc.uploadedBy}</span>
                    <span>{doc.uploadDate}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-3">
                  <button className="flex-1 px-2 sm:px-3 py-2 text-xs font-medium text-teal-600 bg-teal-50 rounded-lg hover:bg-teal-100 whitespace-nowrap">
                    <i className="ri-download-line mr-1"></i>
                    Download
                  </button>
                  <button className="flex-1 px-2 sm:px-3 py-2 text-xs font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 whitespace-nowrap">
                    <i className="ri-share-line mr-1"></i>
                    Share
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Document</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Type</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider hidden sm:table-cell">Project</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider hidden md:table-cell">Size</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider hidden lg:table-cell">Uploaded By</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Date</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredDocuments.map((doc) => (
                    <tr key={doc.id} className="hover:bg-gray-50">
                      <td className="px-4 sm:px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-gray-50 flex items-center justify-center ${doc.color} flex-shrink-0`}>
                            <i className={`${doc.icon} text-base sm:text-lg`}></i>
                          </div>
                          <div className="font-medium text-gray-900 text-xs sm:text-sm truncate max-w-[120px] sm:max-w-[200px]">{doc.name}</div>
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-4">
                        <span className="px-2 py-1 text-xs bg-gray-100 rounded text-gray-700">{doc.type}</span>
                      </td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-gray-600 hidden sm:table-cell truncate max-w-[150px]">{doc.project}</td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-gray-600 hidden md:table-cell">{doc.size}</td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-gray-600 hidden lg:table-cell">{doc.uploadedBy}</td>
                      <td className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-gray-600">{doc.uploadDate}</td>
                      <td className="px-4 sm:px-6 py-4">
                        <div className="flex items-center gap-1 sm:gap-2">
                          <button className="text-teal-500 hover:text-teal-600 w-8 h-8 flex items-center justify-center">
                            <i className="ri-download-line"></i>
                          </button>
                          <button className="text-gray-400 hover:text-gray-600 w-8 h-8 flex items-center justify-center">
                            <i className="ri-share-line"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Upload Document Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">Upload New Document</h2>
              <button 
                onClick={() => setShowUploadModal(false)}
                className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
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
                <label className="block text-sm font-medium text-gray-700 mb-2">Document Type *</label>
                <select
                  value={newDocument.type}
                  onChange={(e) => setNewDocument({...newDocument, type: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                >
                  <option value="Blueprint">Blueprint</option>
                  <option value="Report">Report</option>
                  <option value="Invoice">Invoice</option>
                  <option value="Schedule">Schedule</option>
                  <option value="Photos">Photos</option>
                  <option value="Contract">Contract</option>
                  <option value="Checklist">Checklist</option>
                  <option value="Financial">Financial</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Associated Project *</label>
                <input
                  type="text"
                  value={newDocument.project}
                  onChange={(e) => setNewDocument({...newDocument, project: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="Enter project name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">File Upload</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center hover:border-teal-500 transition-colors cursor-pointer">
                  <i className="ri-upload-cloud-line text-3xl sm:text-4xl text-gray-400 mb-2"></i>
                  <p className="text-sm text-gray-600 mb-1">Click to upload or drag and drop</p>
                  <p className="text-xs text-gray-500">PDF, DOC, XLS, ZIP (max 50MB)</p>
                </div>
              </div>
            </div>
            <div className="px-4 sm:px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-end gap-3">
              <button
                onClick={() => setShowUploadModal(false)}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                onClick={handleUploadDocument}
                className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-teal-500 rounded-lg hover:bg-teal-600 whitespace-nowrap"
              >
                Upload Document
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
