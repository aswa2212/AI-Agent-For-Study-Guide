import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { BookOpen, LogOut, Upload, FileText, FolderOpen, CheckCircle, AlertCircle, Loader, Star, Sparkles } from 'lucide-react';
import { getFacultyMaterials, uploadMaterial } from '../api';
import { MagicBentoCard, GlobalSpotlight, BentoCardGrid } from './MagicBento';
import LightRays from './LightRays';

function FacultyDashboard({ user, onLogout }) {
  const gridRef = useRef(null);
  const [file, setFile] = useState(null);
  const [department, setDepartment] = useState('');
  const [semester, setSemester] = useState('');
  const [subject, setSubject] = useState('');
  const [unit, setUnit] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [materials, setMaterials] = useState([]);
  const [loadingMaterials, setLoadingMaterials] = useState(true);

  useEffect(() => {
    loadMaterials();
  }, []);

  const loadMaterials = async () => {
    try {
      const data = await getFacultyMaterials();
      setMaterials(data.materials || []);
    } catch (error) {
      console.error('Error loading materials:', error);
    } finally {
      setLoadingMaterials(false);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      if (selectedFile.size > 10 * 1024 * 1024) {
        setUploadStatus({
          type: 'error',
          message: 'File size exceeds 10MB limit'
        });
        return;
      }
      setFile(selectedFile);
      setUploadStatus(null);
    } else {
      setUploadStatus({
        type: 'error',
        message: 'Please select a PDF file'
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!file || !department || !semester || !subject || !unit) {
      setUploadStatus({
        type: 'error',
        message: 'Please fill all fields and select a file'
      });
      return;
    }

    setUploading(true);
    setUploadStatus(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('department', department);
      formData.append('semester', semester);
      formData.append('subject', subject);
      formData.append('unit', unit);

      await uploadMaterial(formData);
      
      setUploadStatus({
        type: 'success',
        message: 'Material uploaded and processed successfully!'
      });
      
      // Reset form
      setFile(null);
      setDepartment('');
      setSemester('');
      setSubject('');
      setUnit('');
      document.getElementById('file-input').value = '';
      
      // Reload materials
      loadMaterials();
    } catch (error) {
      setUploadStatus({
        type: 'error',
        message: error.response?.data?.detail || 'Upload failed. Please try again.'
      });
    } finally {
      setUploading(false);
    }
  };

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
                  Faculty Portal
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="bg-secondary rounded-3xl shadow-2xl p-10 border border-gray-800">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-primary p-3 rounded-2xl">
                <Upload className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                Upload Material
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Department */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Department
                </label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="e.g., Computer Science, AIML"
                  className="w-full px-5 py-4 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-black placeholder-gray-400 font-medium"
                  required
                />
              </div>

              {/* Semester */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Semester
                </label>
                <input
                  type="text"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  placeholder="e.g., Semester 3, Sem 1"
                  className="w-full px-5 py-4 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-black placeholder-gray-400 font-medium"
                  required
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Subject
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Data Structures, ML"
                  className="w-full px-5 py-4 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-black placeholder-gray-400 font-medium"
                  required
                />
              </div>

              {/* Unit */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Unit
                </label>
                <input
                  type="text"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  placeholder="e.g., Unit 1, Chapter 1"
                  className="w-full px-5 py-4 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-black placeholder-gray-400 font-medium"
                  required
                />
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  PDF File (Max 10MB)
                </label>
                <div className="relative">
                  <input
                    id="file-input"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <label
                    htmlFor="file-input"
                    className="flex items-center justify-center gap-3 w-full px-6 py-8 border-2 border-dashed border-primary rounded-xl cursor-pointer hover:border-primary-600 hover:bg-primary/10 transition-all bg-dark-card"
                  >
                    <FileText className="w-8 h-8 text-primary" />
                    <span className="text-gray-300 font-semibold text-lg">
                      {file ? file.name : 'Click to select PDF'}
                    </span>
                  </label>
                </div>
              </div>

              {/* Status Messages */}
              {uploadStatus && (
                <div
                  className={`flex items-center gap-3 p-5 rounded-2xl border-2 ${
                    uploadStatus.type === 'success'
                      ? 'bg-green-500/20 text-green-100 border-green-400/50'
                      : 'bg-red-500/20 text-red-100 border-red-400/50'
                  }`}
                >
                  {uploadStatus.type === 'success' ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <AlertCircle className="w-6 h-6" />
                  )}
                  <p className="font-bold">{uploadStatus.message}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={uploading}
                className="w-full bg-primary text-white py-5 px-6 rounded-xl font-bold text-lg hover:bg-primary-600 hover:shadow-lg hover:shadow-primary/20 focus:outline-none focus:ring-2 focus:ring-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {uploading ? (
                  <>
                    <Loader className="w-6 h-6 animate-spin" />
                    <span>Processing... (30-60s)</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-6 h-6" />
                    <span>Upload & Generate AI Content</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Uploaded Materials */}
          <div className="bg-secondary rounded-3xl shadow-2xl p-10 border border-gray-800">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-primary p-3 rounded-2xl">
                <FolderOpen className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                Your Materials
              </h2>
            </div>

            {loadingMaterials ? (
              <div className="flex justify-center items-center py-20">
                <Loader className="w-12 h-12 animate-spin text-white" />
              </div>
            ) : materials.length === 0 ? (
              <div className="text-center py-20">
                <FileText className="w-20 h-20 text-white/30 mx-auto mb-6" />
                <p className="text-white/80 font-bold text-xl">No materials yet</p>
                <p className="text-white/60 text-sm mt-2">Upload your first PDF to get started!</p>
              </div>
            ) : (
              <BentoCardGrid gridRef={gridRef}>
                {materials.map((material, index) => (
                  <MagicBentoCard
                    key={index}
                    enableStars={true}
                    enableBorderGlow={true}
                    enableTilt={true}
                    clickEffect={true}
                    enableMagnetism={true}
                    particleCount={6}
                    glowColor="16, 185, 129"
                    style={{ minHeight: '180px' }}
                  >
                    <div className="h-full flex flex-col justify-between">
                      <div className="magic-bento-card__header">
                        <div className="magic-bento-card__label text-primary font-semibold">
                          {material.department.replace(/_/g, ' ')}
                        </div>
                      </div>
                      <div className="magic-bento-card__content">
                        <h3 className="magic-bento-card__title text-xl font-bold text-white">
                          {material.subject.replace(/_/g, ' ')}
                        </h3>
                        <p className="magic-bento-card__description text-gray-400">
                          {material.unit.replace(/_/g, ' ')} • {material.semester.replace(/_/g, ' ')}
                        </p>
                        <p className="text-gray-500 text-xs mt-2">
                          {new Date(material.uploaded_at * 1000).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </MagicBentoCard>
                ))}
              </BentoCardGrid>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default FacultyDashboard;
