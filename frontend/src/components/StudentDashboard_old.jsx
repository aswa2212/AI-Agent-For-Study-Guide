import { useState, useEffect } from 'react';
import { BookOpen, LogOut, ChevronRight, Loader } from 'lucide-react';
import { getMaterialStructure, getStudentMaterials, getUnitsForSubject } from '../api';
import ChatInterface from './ChatInterface';
import Flashcards from './Flashcards';

function StudentDashboard({ user, onLogout }) {
  const [structure, setStructure] = useState({});
  const [loading, setLoading] = useState(true);
  
  // Selection state
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedSem, setSelectedSem] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedUnit, setSelectedUnit] = useState('');
  
  // Units state
  const [units, setUnits] = useState([]);
  const [loadingUnits, setLoadingUnits] = useState(false);
  
  // Material data
  const [materialData, setMaterialData] = useState(null);
  const [loadingMaterial, setLoadingMaterial] = useState(false);
  
  // Active tab
  const [activeTab, setActiveTab] = useState('summary');

  useEffect(() => {
    loadStructure();
  }, []);

  const loadStructure = async () => {
    try {
      const data = await getMaterialStructure();
      setStructure(data);
      
      // Auto-select if user has department/semester
      if (user.department && data[user.department]) {
        setSelectedDept(user.department);
        if (user.semester && data[user.department][user.semester]) {
          setSelectedSem(user.semester);
        }
      }
    } catch (error) {
      console.error('Error loading structure:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMaterial = async () => {
    if (!selectedDept || !selectedSem || !selectedSubject || !selectedUnit) return;
    
    setLoadingMaterial(true);
    try {
      const data = await getStudentMaterials(selectedDept, selectedSem, selectedSubject, selectedUnit);
      setMaterialData(data);
      setActiveTab('summary');
    } catch (error) {
      console.error('Error loading material:', error);
      alert('Error loading material. Please try again.');
    } finally {
      setLoadingMaterial(false);
    }
  };

  useEffect(() => {
    if (selectedDept && selectedSem && selectedSubject && selectedUnit) {
      loadMaterial();
    } else {
      setMaterialData(null);
    }
  }, [selectedDept, selectedSem, selectedSubject, selectedUnit]);

  // Load units when subject is selected
  useEffect(() => {
    if (selectedDept && selectedSem && selectedSubject) {
      loadUnits();
    } else {
      setUnits([]);
      setSelectedUnit('');
    }
  }, [selectedDept, selectedSem, selectedSubject]);

  const loadUnits = async () => {
    setLoadingUnits(true);
    try {
      const data = await getUnitsForSubject(selectedDept, selectedSem, selectedSubject);
      setUnits(data.units || []);
    } catch (error) {
      console.error('Error loading units:', error);
      setUnits([]);
    } finally {
      setLoadingUnits(false);
    }
  };

  const departments = Object.keys(structure);
  const semesters = selectedDept ? Object.keys(structure[selectedDept] || {}) : [];
  const subjects = selectedDept && selectedSem ? structure[selectedDept][selectedSem] || [] : [];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader className="w-8 h-8 animate-spin text-primary-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <BookOpen className="w-8 h-8 text-primary-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Student Portal</h1>
                <p className="text-sm text-gray-600">Welcome, {user.name}</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center px-4 py-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
            >
              <LogOut className="w-5 h-5 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Breadcrumb */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Study Material</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Department */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Department
              </label>
              <select
                value={selectedDept}
                onChange={(e) => {
                  setSelectedDept(e.target.value);
                  setSelectedSem('');
                  setSelectedSubject('');
                  setSelectedUnit('');
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              >
                <option value="">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>{dept.replace(/_/g, ' ')}</option>
                ))}
              </select>
            </div>

            {/* Semester */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Semester
              </label>
              <select
                value={selectedSem}
                onChange={(e) => {
                  setSelectedSem(e.target.value);
                  setSelectedSubject('');
                  setSelectedUnit('');
                }}
                disabled={!selectedDept}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-gray-100"
              >
                <option value="">Select Semester</option>
                {semesters.map((sem) => (
                  <option key={sem} value={sem}>{sem.replace(/_/g, ' ')}</option>
                ))}
              </select>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject
              </label>
              <select
                value={selectedSubject}
                onChange={(e) => {
                  setSelectedSubject(e.target.value);
                  setSelectedUnit('');
                }}
                disabled={!selectedSem}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-gray-100"
              >
                <option value="">Select Subject</option>
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>{subject.replace(/_/g, ' ')}</option>
                ))}
              </select>
            </div>

            {/* Unit */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Unit {loadingUnits && <span className="text-xs text-gray-500">(Loading...)</span>}
              </label>
              <select
                value={selectedUnit}
                onChange={(e) => setSelectedUnit(e.target.value)}
                disabled={!selectedSubject || loadingUnits}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none disabled:bg-gray-100"
              >
                <option value="">Select Unit</option>
                {units.map((unit) => (
                  <option key={unit} value={unit}>{unit.replace(/_/g, ' ')}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Breadcrumb Display */}
          {(selectedDept || selectedSem || selectedSubject || selectedUnit) && (
            <div className="mt-4 flex items-center text-sm text-gray-600">
              <span className="font-medium">Path:</span>
              {selectedDept && (
                <>
                  <ChevronRight className="w-4 h-4 mx-1" />
                  <span>{selectedDept.replace(/_/g, ' ')}</span>
                </>
              )}
              {selectedSem && (
                <>
                  <ChevronRight className="w-4 h-4 mx-1" />
                  <span>{selectedSem.replace(/_/g, ' ')}</span>
                </>
              )}
              {selectedSubject && (
                <>
                  <ChevronRight className="w-4 h-4 mx-1" />
                  <span>{selectedSubject.replace(/_/g, ' ')}</span>
                </>
              )}
              {selectedUnit && (
                <>
                  <ChevronRight className="w-4 h-4 mx-1" />
                  <span>{selectedUnit.replace(/_/g, ' ')}</span>
                </>
              )}
            </div>
          )}
        </div>

        {/* Material Content */}
        {loadingMaterial ? (
          <div className="bg-white rounded-lg shadow-md p-12 flex items-center justify-center">
            <div className="text-center">
              <Loader className="w-8 h-8 animate-spin text-primary-600 mx-auto mb-4" />
              <p className="text-gray-600">Loading study materials...</p>
            </div>
          </div>
        ) : materialData ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Sidebar - Lecture Notes */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">📄 Lecture Notes</h3>
                <a
                  href={materialData.pdf_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-primary-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-primary-700 transition text-center"
                >
                  Download PDF
                </a>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">📚 Syllabus</h3>
                <div className="text-sm text-gray-600 space-y-2">
                  <p><strong>Subject:</strong> {materialData.subject.replace(/_/g, ' ')}</p>
                  <p><strong>Unit:</strong> {materialData.unit.replace(/_/g, ' ')}</p>
                  <p className="mt-4 text-xs text-gray-500">
                    This section contains AI-generated study materials based on the uploaded lecture PDF.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Content - Tabs */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                {/* Tabs */}
                <div className="border-b border-gray-200">
                  <div className="flex">
                    <button
                      onClick={() => setActiveTab('summary')}
                      className={`flex-1 px-6 py-3 text-sm font-medium transition ${
                        activeTab === 'summary'
                          ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      Summary
                    </button>
                    <button
                      onClick={() => setActiveTab('flashcards')}
                      className={`flex-1 px-6 py-3 text-sm font-medium transition ${
                        activeTab === 'flashcards'
                          ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      Flashcards
                    </button>
                    <button
                      onClick={() => setActiveTab('chat')}
                      className={`flex-1 px-6 py-3 text-sm font-medium transition ${
                        activeTab === 'chat'
                          ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      Chat
                    </button>
                  </div>
                </div>

                {/* Tab Content */}
                <div className="p-6">
                  {activeTab === 'summary' && (
                    <div className="prose max-w-none">
                      <div 
                        className="text-gray-700 leading-relaxed"
                        dangerouslySetInnerHTML={{ 
                          __html: materialData.summary.replace(/\n/g, '<br/>').replace(/##/g, '<h2 class="text-xl font-semibold mt-6 mb-3">').replace(/<h2/g, '</h2><h2') 
                        }}
                      />
                    </div>
                  )}

                  {activeTab === 'flashcards' && (
                    <Flashcards 
                      flashcards={materialData.flashcards}
                      hasPersonalFlashcards={materialData.has_personal_flashcards}
                      department={selectedDept}
                      semester={selectedSem}
                      subject={selectedSubject}
                      unit={selectedUnit}
                      onFlashcardsUpdate={loadMaterial}
                    />
                  )}

                  {activeTab === 'chat' && (
                    <ChatInterface
                      department={selectedDept}
                      semester={selectedSem}
                      subject={selectedSubject}
                      unit={selectedUnit}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Material Selected</h3>
            <p className="text-gray-600">
              Please select a department, semester, subject, and unit to view study materials.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default StudentDashboard;
