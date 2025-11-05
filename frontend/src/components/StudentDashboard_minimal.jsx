import { useState, useEffect } from 'react';
import { BookOpen, LogOut, Loader, Home, FolderOpen } from 'lucide-react';
import { getMaterialStructure, getStudentMaterials, getUnitsForSubject } from '../api';
import ChatInterface from './ChatInterface';
import Flashcards from './Flashcards';
import Folder from './Folder';

function StudentDashboard({ user, onLogout }) {
  const [structure, setStructure] = useState({});
  const [loading, setLoading] = useState(true);
  
  // Navigation state
  const [view, setView] = useState('departments'); // departments, semesters, subjects, units, material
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
    } catch (error) {
      console.error('Error loading structure:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUnits = async (dept, sem, subject) => {
    setLoadingUnits(true);
    try {
      const data = await getUnitsForSubject(dept, sem, subject);
      setUnits(data.units || []);
    } catch (error) {
      console.error('Error loading units:', error);
      setUnits([]);
    } finally {
      setLoadingUnits(false);
    }
  };

  const loadMaterial = async (dept, sem, subject, unit) => {
    setLoadingMaterial(true);
    try {
      const data = await getStudentMaterials(dept, sem, subject, unit);
      setMaterialData(data);
      setActiveTab('summary');
      setView('material');
    } catch (error) {
      console.error('Error loading material:', error);
      alert('Error loading material. Please try again.');
    } finally {
      setLoadingMaterial(false);
    }
  };

  const handleDeptClick = (dept) => {
    setSelectedDept(dept);
    setSelectedSem('');
    setSelectedSubject('');
    setSelectedUnit('');
    setView('semesters');
  };

  const handleSemClick = (sem) => {
    setSelectedSem(sem);
    setSelectedSubject('');
    setSelectedUnit('');
    setView('subjects');
  };

  const handleSubjectClick = async (subject) => {
    setSelectedSubject(subject);
    setSelectedUnit('');
    await loadUnits(selectedDept, selectedSem, subject);
    setView('units');
  };

  const handleUnitClick = (unit) => {
    setSelectedUnit(unit);
    loadMaterial(selectedDept, selectedSem, selectedSubject, unit);
  };

  const handleBack = () => {
    if (view === 'material') {
      setView('units');
      setMaterialData(null);
    } else if (view === 'units') {
      setView('subjects');
      setSelectedUnit('');
    } else if (view === 'subjects') {
      setView('semesters');
      setSelectedSubject('');
    } else if (view === 'semesters') {
      setView('departments');
      setSelectedSem('');
    }
  };

  const departments = Object.keys(structure);
  const semesters = selectedDept ? Object.keys(structure[selectedDept] || {}) : [];
  const subjects = selectedDept && selectedSem ? structure[selectedDept][selectedSem] || [] : [];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-secondary">
        <Loader className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-2 border-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-xl">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-dark">Student Portal</h1>
                <p className="text-sm text-primary font-medium mt-1">Welcome back, {user.name}!</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-6 py-3 text-dark hover:text-white bg-accent hover:bg-primary rounded-xl transition-all duration-300 font-medium shadow-sm hover:shadow-md"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        {view !== 'departments' && (
          <div className="mb-6 flex items-center gap-3">
            <button
              onClick={() => {
                setView('departments');
                setSelectedDept('');
                setSelectedSem('');
                setSelectedSubject('');
                setSelectedUnit('');
                setMaterialData(null);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-accent transition-colors text-dark font-medium"
            >
              <Home className="w-4 h-4" />
              Home
            </button>
            {view !== 'departments' && (
              <button
                onClick={handleBack}
                className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
              >
                ← Back
              </button>
            )}
          </div>
        )}

        {/* Folder Views */}
        {view === 'departments' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-dark mb-6 flex items-center gap-3">
              <FolderOpen className="w-7 h-7 text-primary" />
              Select Your Department
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
              {departments.map((dept) => (
                <Folder
                  key={dept}
                  color="#997782"
                  size={1.5}
                  label={dept.replace(/_/g, ' ')}
                  onClick={() => handleDeptClick(dept)}
                  className="hover:scale-110 transition-transform duration-300"
                />
              ))}
            </div>
          </div>
        )}

        {view === 'semesters' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-dark mb-2">{selectedDept.replace(/_/g, ' ')}</h2>
            <p className="text-primary mb-6">Select a Semester</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
              {semesters.map((sem) => (
                <Folder
                  key={sem}
                  color="#F8DBDB"
                  size={1.5}
                  label={sem.replace(/_/g, ' ')}
                  onClick={() => handleSemClick(sem)}
                  className="hover:scale-110 transition-transform duration-300"
                />
              ))}
            </div>
          </div>
        )}

        {view === 'subjects' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-dark mb-2">
              {selectedDept.replace(/_/g, ' ')} - {selectedSem.replace(/_/g, ' ')}
            </h2>
            <p className="text-primary mb-6">Select a Subject</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
              {subjects.map((subject) => (
                <Folder
                  key={subject}
                  color="#674348"
                  size={1.5}
                  label={subject.replace(/_/g, ' ')}
                  onClick={() => handleSubjectClick(subject)}
                  className="hover:scale-110 transition-transform duration-300"
                />
              ))}
            </div>
          </div>
        )}

        {view === 'units' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-dark mb-2">
              {selectedSubject.replace(/_/g, ' ')}
            </h2>
            <p className="text-primary mb-6">Select a Unit</p>
            {loadingUnits ? (
              <div className="flex justify-center py-12">
                <Loader className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                {units.map((unit) => (
                  <Folder
                    key={unit}
                    color="#997782"
                    size={1.5}
                    label={unit.replace(/_/g, ' ')}
                    onClick={() => handleUnitClick(unit)}
                    className="hover:scale-110 transition-transform duration-300"
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Material View */}
        {view === 'material' && materialData && (
          <div className="space-y-6">
            {/* Material Header */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-dark mb-2">
                {selectedSubject.replace(/_/g, ' ')} - {selectedUnit.replace(/_/g, ' ')}
              </h2>
              <p className="text-primary">
                {selectedDept.replace(/_/g, ' ')} • {selectedSem.replace(/_/g, ' ')}
              </p>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="flex border-b border-accent">
                <button
                  onClick={() => setActiveTab('summary')}
                  className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                    activeTab === 'summary'
                      ? 'bg-primary text-white'
                      : 'text-dark hover:bg-accent'
                  }`}
                >
                  Summary
                </button>
                <button
                  onClick={() => setActiveTab('flashcards')}
                  className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                    activeTab === 'flashcards'
                      ? 'bg-primary text-white'
                      : 'text-dark hover:bg-accent'
                  }`}
                >
                  Flashcards
                </button>
                <button
                  onClick={() => setActiveTab('chat')}
                  className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                    activeTab === 'chat'
                      ? 'bg-primary text-white'
                      : 'text-dark hover:bg-accent'
                  }`}
                >
                  AI Chat
                </button>
              </div>

              <div className="p-6">
                {activeTab === 'summary' && (
                  <div className="prose max-w-none">
                    <div 
                      className="text-dark leading-relaxed"
                      dangerouslySetInnerHTML={{ 
                        __html: materialData.summary.replace(/\n/g, '<br/>') 
                      }}
                    />
                  </div>
                )}

                {activeTab === 'flashcards' && (
                  <Flashcards
                    flashcards={materialData.flashcards}
                    department={selectedDept}
                    semester={selectedSem}
                    subject={selectedSubject}
                    unit={selectedUnit}
                    hasPersonalFlashcards={materialData.has_personal_flashcards}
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
        )}

        {loadingMaterial && (
          <div className="flex justify-center items-center py-20">
            <Loader className="w-12 h-12 animate-spin text-primary" />
          </div>
        )}
      </main>
    </div>
  );
}

export default StudentDashboard;
