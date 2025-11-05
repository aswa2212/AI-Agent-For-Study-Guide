import { useState, useEffect } from 'react';
import { Upload, FileText, LogOut, CheckCircle, AlertCircle, Loader, BookOpen, FolderOpen } from 'lucide-react';
import { uploadMaterial, getFacultyMaterials } from '../api';
import Folder from './Folder';

function FacultyDashboard({ user, onLogout }) {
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
                <h1 className="text-3xl font-bold text-dark">Faculty Portal</h1>
                <p className="text-sm text-primary font-medium mt-1">Welcome, {user.name}</p>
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary/10 p-2 rounded-lg">
                <Upload className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-dark">Upload Study Material</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Department */}
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">
                  Department
                </label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="e.g., Computer Science, AIML"
                  className="w-full px-4 py-3 border-2 border-accent rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-secondary/30"
                  required
                />
              </div>

              {/* Semester */}
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">
                  Semester
                </label>
                <input
                  type="text"
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  placeholder="e.g., Semester 3, Sem 1"
                  className="w-full px-4 py-3 border-2 border-accent rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-secondary/30"
                  required
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Data Structures, Machine Learning"
                  className="w-full px-4 py-3 border-2 border-accent rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-secondary/30"
                  required
                />
              </div>

              {/* Unit */}
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">
                  Unit
                </label>
                <input
                  type="text"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  placeholder="e.g., Unit 1, Chapter 1"
                  className="w-full px-4 py-3 border-2 border-accent rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all bg-secondary/30"
                  required
                />
              </div>

              {/* File Upload */}
              <div>
                <label className="block text-sm font-semibold text-dark mb-2">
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
                    className="flex items-center justify-center gap-3 w-full px-4 py-6 border-2 border-dashed border-primary/30 rounded-xl cursor-pointer hover:border-primary hover:bg-primary/5 transition-all bg-secondary/30"
                  >
                    <FileText className="w-6 h-6 text-primary" />
                    <span className="text-dark font-medium">
                      {file ? file.name : 'Click to select PDF file'}
                    </span>
                  </label>
                </div>
              </div>

              {/* Status Messages */}
              {uploadStatus && (
                <div
                  className={`flex items-center gap-3 p-4 rounded-xl ${
                    uploadStatus.type === 'success'
                      ? 'bg-green-50 text-green-800 border-2 border-green-200'
                      : 'bg-red-50 text-red-800 border-2 border-red-200'
                  }`}
                >
                  {uploadStatus.type === 'success' ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <AlertCircle className="w-5 h-5" />
                  )}
                  <p className="font-medium">{uploadStatus.message}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={uploading}
                className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-primary text-white rounded-xl hover:bg-primary/90 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-300 font-semibold text-lg shadow-md hover:shadow-lg"
              >
                {uploading ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    Processing... (30-60 seconds)
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5" />
                    Upload & Generate AI Content
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Uploaded Materials */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary/10 p-2 rounded-lg">
                <FolderOpen className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-dark">Your Materials</h2>
            </div>

            {loadingMaterials ? (
              <div className="flex justify-center items-center py-12">
                <Loader className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : materials.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 font-medium">No materials uploaded yet</p>
                <p className="text-sm text-gray-400 mt-2">Upload your first PDF to get started!</p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {materials.map((material, index) => (
                  <div
                    key={index}
                    className="p-5 bg-secondary/50 rounded-xl border-2 border-accent hover:border-primary transition-all hover:shadow-md"
                  >
                    <div className="flex items-start gap-3">
                      <div className="bg-primary/10 p-2 rounded-lg">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-dark text-lg">
                          {material.subject.replace(/_/g, ' ')} - {material.unit.replace(/_/g, ' ')}
                        </h3>
                        <p className="text-sm text-primary font-medium mt-1">
                          {material.department.replace(/_/g, ' ')} • {material.semester.replace(/_/g, ' ')}
                        </p>
                        <p className="text-xs text-gray-500 mt-2">
                          Uploaded: {new Date(material.uploaded_at * 1000).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default FacultyDashboard;
