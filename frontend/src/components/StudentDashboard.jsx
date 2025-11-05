import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { BookOpen, LogOut, FolderOpen, BookMarked, Zap, MessageSquare, Loader, Star, Sparkles, Rocket, Brain, Home } from 'lucide-react';
import { MagicBentoCard, GlobalSpotlight, BentoCardGrid } from './MagicBento';
import Folder from './Folder';
import { getMaterialStructure, getStudentMaterials, getUnitsForSubject } from '../api';
import ChatInterface from './ChatInterface';
import Flashcards from './Flashcards';
import LightRays from './LightRays';

function StudentDashboard({ user, onLogout }) {
  const gridRef = useRef(null);
  const [structure, setStructure] = useState({});
  const [loading, setLoading] = useState(true);
  
  // Navigation state
  const [view, setView] = useState('departments');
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
      <div className="min-h-screen animated-gradient flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block p-6 bg-white/10 backdrop-blur-md rounded-3xl border-2 border-white/30 pulse-scale">
            <Loader className="w-16 h-16 animate-spin text-white" />
          </div>
          <p className="text-white font-bold text-xl mt-6">Loading your portal...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark relative">
      <LightRays
        raysOrigin="top-center"
        raysColor="#ffffff"
        raysSpeed={1.2}
        lightSpread={0.9}
        rayLength={1.5}
        followMouse={true}
        mouseInfluence={0.08}
        noiseAmount={0.05}
        distortion={0.03}
      />
      <GlobalSpotlight gridRef={gridRef} enabled={true} spotlightRadius={300} glowColor="16, 185, 129" />
      {/* Header */}
      <header className="bg-secondary border-b border-gray-800 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-primary p-4 rounded-2xl shadow-lg shadow-primary/20">
                <BookOpen className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">
                  Student Portal
                </h1>
                <p className="text-gray-400 font-medium mt-1">
                  Welcome, {user.name}
                </p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-3 px-6 py-4 bg-dark-card hover:bg-primary text-gray-300 hover:text-white rounded-xl transition-all duration-300 font-bold border border-gray-700 hover:border-primary"
            >
              <LogOut className="w-6 h-6" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Breadcrumb */}
        {view !== 'departments' && (
          <div className="mb-8 flex items-center gap-4">
            <button
              onClick={() => {
                setView('departments');
                setSelectedDept('');
                setSelectedSem('');
                setSelectedSubject('');
                setSelectedUnit('');
                setMaterialData(null);
              }}
              className="flex items-center gap-2 px-6 py-3 glass rounded-2xl hover:bg-white/20 transition-all text-white font-bold border-2 border-white/30 hover:scale-105"
            >
              <Home className="w-5 h-5" />
              Home
            </button>
            {view !== 'departments' && (
              <button
                onClick={handleBack}
                className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-600 transition-all font-bold"
              >
                ← Back
              </button>
            )}
          </div>
        )}

        {/* Folder Views */}
        {view === 'departments' && (
          <BentoCardGrid gridRef={gridRef}>
            {departments.map((dept) => (
              <MagicBentoCard
                key={dept}
                enableStars={true}
                enableBorderGlow={true}
                enableTilt={true}
                clickEffect={true}
                enableMagnetism={true}
                particleCount={8}
                glowColor="16, 185, 129"
                className="cursor-pointer"
                style={{ minHeight: '200px' }}
              >
                <div onClick={() => handleDeptClick(dept)} className="h-full flex flex-col justify-between">
                  <div className="magic-bento-card__header">
                    <div className="magic-bento-card__label text-primary font-semibold">Department</div>
                  </div>
                  <div className="magic-bento-card__content">
                    <h2 className="magic-bento-card__title text-2xl font-bold text-white">{dept.replace(/_/g, ' ')}</h2>
                    <p className="magic-bento-card__description text-gray-400">Click to explore</p>
                  </div>
                </div>
              </MagicBentoCard>
            ))}
          </BentoCardGrid>
        )}

        {view === 'semesters' && (
          <BentoCardGrid gridRef={gridRef}>
            {semesters.map((sem) => (
              <MagicBentoCard
                key={sem}
                enableStars={true}
                enableBorderGlow={true}
                enableTilt={true}
                clickEffect={true}
                enableMagnetism={true}
                particleCount={8}
                glowColor="20, 184, 166"
                className="cursor-pointer"
                style={{ minHeight: '200px' }}
              >
                <div onClick={() => handleSemClick(sem)} className="h-full flex flex-col justify-between">
                  <div className="magic-bento-card__header">
                    <div className="magic-bento-card__label text-teal-400 font-semibold">{selectedDept.replace(/_/g, ' ')}</div>
                  </div>
                  <div className="magic-bento-card__content">
                    <h2 className="magic-bento-card__title text-2xl font-bold text-white">{sem.replace(/_/g, ' ')}</h2>
                    <p className="magic-bento-card__description text-gray-400">Select semester</p>
                  </div>
                </div>
              </MagicBentoCard>
            ))}
          </BentoCardGrid>
        )}

        {view === 'subjects' && (
          <BentoCardGrid gridRef={gridRef}>
            {subjects.map((subject) => (
              <MagicBentoCard
                key={subject}
                enableStars={true}
                enableBorderGlow={true}
                enableTilt={true}
                clickEffect={true}
                enableMagnetism={true}
                particleCount={8}
                glowColor="6, 182, 212"
                className="cursor-pointer"
                style={{ minHeight: '200px' }}
              >
                <div onClick={() => handleSubjectClick(subject)} className="h-full flex flex-col justify-between">
                  <div className="magic-bento-card__header">
                    <div className="magic-bento-card__label text-cyan-400 font-semibold">{selectedSem.replace(/_/g, ' ')}</div>
                  </div>
                  <div className="magic-bento-card__content">
                    <h2 className="magic-bento-card__title text-2xl font-bold text-white">{subject.replace(/_/g, ' ')}</h2>
                    <p className="magic-bento-card__description text-gray-400">Choose subject</p>
                  </div>
                </div>
              </MagicBentoCard>
            ))}
          </BentoCardGrid>
        )}

        {view === 'units' && (
          <>
            {loadingUnits ? (
              <div className="flex justify-center py-20">
                <Loader className="w-12 h-12 animate-spin text-white" />
              </div>
            ) : (
              <BentoCardGrid gridRef={gridRef}>
                {units.map((unit) => (
                  <MagicBentoCard
                    key={unit}
                    enableStars={true}
                    enableBorderGlow={true}
                    enableTilt={true}
                    clickEffect={true}
                    enableMagnetism={true}
                    particleCount={8}
                    glowColor="8, 145, 178"
                    className="cursor-pointer"
                    style={{ minHeight: '200px' }}
                  >
                    <div onClick={() => handleUnitClick(unit)} className="h-full flex flex-col justify-between">
                      <div className="magic-bento-card__header">
                        <div className="magic-bento-card__label text-cyan-500 font-semibold">{selectedSubject.replace(/_/g, ' ')}</div>
                      </div>
                      <div className="magic-bento-card__content">
                        <h2 className="magic-bento-card__title text-2xl font-bold text-white">{unit.replace(/_/g, ' ')}</h2>
                        <p className="magic-bento-card__description text-gray-400">View materials</p>
                      </div>
                    </div>
                  </MagicBentoCard>
                ))}
              </BentoCardGrid>
            )}
          </>
        )}

        {/* Material View */}
        {view === 'material' && materialData && (
          <div className="space-y-6">
            {/* Material Header */}
            <div className="glass rounded-3xl shadow-2xl p-8 border-2 border-white/30">
              <div className="flex items-center gap-4">
                <div className="bg-primary p-4 rounded-2xl">
                  <BookMarked className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-black text-white" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                    {selectedSubject.replace(/_/g, ' ')} - {selectedUnit.replace(/_/g, ' ')}
                  </h2>
                  <p className="text-white/80 font-semibold mt-1">
                    {selectedDept.replace(/_/g, ' ')} • {selectedSem.replace(/_/g, ' ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="glass rounded-3xl shadow-2xl overflow-hidden border-2 border-white/30">
              <div className="flex border-b-2 border-white/20">
                <button
                  onClick={() => setActiveTab('summary')}
                  className={`flex-1 px-8 py-5 font-black text-lg transition-all flex items-center justify-center gap-2 ${
                    activeTab === 'summary'
                      ? 'bg-primary text-white shadow-xl'
                      : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  <BookOpen className="w-6 h-6" />
                  Summary
                </button>
                <button
                  onClick={() => setActiveTab('flashcards')}
                  className={`flex-1 px-8 py-5 font-black text-lg transition-all flex items-center justify-center gap-2 ${
                    activeTab === 'flashcards'
                      ? 'bg-primary text-white shadow-xl'
                      : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  <Zap className="w-6 h-6" />
                  Flashcards
                </button>
                <button
                  onClick={() => setActiveTab('chat')}
                  className={`flex-1 px-8 py-5 font-black text-lg transition-all flex items-center justify-center gap-2 ${
                    activeTab === 'chat'
                      ? 'bg-primary text-white shadow-xl'
                      : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  <MessageSquare className="w-6 h-6" />
                  AI Chat
                </button>
              </div>

              <div className="p-8 bg-white/5">
                {activeTab === 'summary' && (
                  <div className="prose max-w-none">
                    <div 
                      className="text-white leading-relaxed text-lg"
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
            <div className="text-center">
              <div className="inline-block p-6 glass rounded-3xl border-2 border-white/30 pulse-scale">
                <Loader className="w-16 h-16 animate-spin text-white" />
              </div>
              <p className="text-white font-bold text-xl mt-6">Loading materials...</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default StudentDashboard;
