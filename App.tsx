/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Compass, Map, MessageSquareCode, ArrowRight, Laptop, Award, Brain, Cloud, Shield, Binary, Code2 } from 'lucide-react';
import { Course, UserProfile } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { CourseExplorer } from './components/CourseExplorer';
import { RoadmapView } from './components/RoadmapView';
import { AIAssistant } from './components/AIAssistant';
import { StudentDashboard } from './components/StudentDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { AuthModal } from './components/AuthModal';
import { CourseDetailsModal } from './components/CourseDetailsModal';
import { Footer } from './components/Footer';
import { CATEGORIES, COMPANY_PATHS } from './data';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  
  // Modals state
  const [authOpen, setAuthOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  
  // Hero Search state
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Initial Page Load state syncs
  useEffect(() => {
    fetchCourses();
    verifyActiveSession();
    
    // Default theme check
    const savedTheme = localStorage.getItem('certifyhub_theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const handleSetDarkMode = (dark: boolean) => {
    setDarkMode(dark);
    if (dark) {
      localStorage.setItem('certifyhub_theme', 'dark');
      document.documentElement.classList.add('dark');
    } else {
      localStorage.setItem('certifyhub_theme', 'light');
      document.documentElement.classList.remove('dark');
    }
  };

  const fetchCourses = async () => {
    setLoadingCourses(true);
    try {
      const res = await fetch('/api/courses');
      const data = await res.json();
      if (res.ok) {
        setCourses(data);
      }
    } catch (e) {
      console.error("Error fetching courses database", e);
    } finally {
      setLoadingCourses(false);
    }
  };

  const verifyActiveSession = async () => {
    const token = localStorage.getItem('certifyhub_token');
    if (!token) return;

    try {
      const res = await fetch('/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data.profile);
      } else {
        localStorage.removeItem('certifyhub_token');
      }
    } catch (e) {
      console.error("Error verifying login session", e);
    }
  };

  // ==================== STATE MANAGEMENT CALLBACKS ====================

  const handleAuthSuccess = (profile: UserProfile, token: string) => {
    setUser(profile);
    localStorage.setItem('certifyhub_token', token);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('certifyhub_token');
    setCurrentTab('home');
  };

  const handleSaveToggle = async (courseId: string) => {
    const token = localStorage.getItem('certifyhub_token');
    if (!token) {
      setAuthOpen(true);
      return;
    }

    try {
      const res = await fetch(`/api/user/save-course/${courseId}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && user) {
        setUser({
          ...user,
          progress: {
            ...user.progress,
            savedCourses: data.savedCourses
          }
        });
      }
    } catch (e) {
      console.error("Failed to toggle bookmark save", e);
    }
  };

  const handleToggleNodeCompletion = async (roadmapId: string, nodeId: string) => {
    const token = localStorage.getItem('certifyhub_token');
    if (!token) {
      setAuthOpen(true);
      return;
    }

    try {
      const res = await fetch(`/api/user/roadmap/${roadmapId}/toggle/${nodeId}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && user) {
        setUser({
          ...user,
          progress: {
            ...user.progress,
            completedTopics: data.completedTopics
          }
        });
      }
    } catch (e) {
      console.error("Failed to toggle roadmap node completion progress", e);
    }
  };

  const handleUpdateProfile = async (name: string, email: string): Promise<boolean> => {
    const token = localStorage.getItem('certifyhub_token');
    if (!token) return false;

    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name, email })
      });
      const data = await res.json();
      if (res.ok && user) {
        setUser(data.profile);
        return true;
      }
      return false;
    } catch (e) {
      console.error("Profile edit request failed", e);
      return false;
    }
  };

  // Admin Callbacks to update local state after server API responds
  const handleAddCourseLocal = (newCourse: Course) => {
    setCourses([newCourse, ...courses]);
  };

  const handleEditCourseLocal = (updated: Course) => {
    setCourses(courses.map((c) => c.id === updated.id ? updated : c));
  };

  const handleDeleteCourseLocal = (courseId: string) => {
    setCourses(courses.filter((c) => c.id !== courseId));
  };

  const handleCategoryCardClick = (catId: string) => {
    setSearchQuery('');
    setCurrentTab('explore');
    // We scroll up slightly to center view
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-200">
      
      {/* Navigation bar component */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        user={user}
        onLogout={handleLogout}
        onOpenAuth={() => setAuthOpen(true)}
        darkMode={darkMode}
        setDarkMode={handleSetDarkMode}
      />

      {/* Main Tab Router Switch */}
      <main className="flex-grow">
        {currentTab === 'home' && (
          <div className="animate-fade-in">
            {/* Landing Hero */}
            <Hero
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onExploreClick={() => setCurrentTab('explore')}
              onRoadmapsClick={() => setCurrentTab('roadmaps')}
            />

            {/* Featured categories list */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                  Browse Free Certificates by Field
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1.5">
                  Select a tech specialty below to explore hundreds of high-quality courses.
                </p>
              </div>

              {/* Grid bento */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {CATEGORIES.map((cat) => {
                  let IconColor = 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400';
                  if (cat.id === 'ai-ml') IconColor = 'bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400';
                  if (cat.id === 'cloud') IconColor = 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400';
                  if (cat.id === 'cyber') IconColor = 'bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400';
                  if (cat.id === 'dsa') IconColor = 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400';
                  if (cat.id === 'prog-langs') IconColor = 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400';

                  // Select local Icon
                  let LucideIcon = Code2;
                  if (cat.icon === 'Globe') LucideIcon = Compass;
                  if (cat.icon === 'Brain') LucideIcon = Brain;
                  if (cat.icon === 'Cloud') LucideIcon = Cloud;
                  if (cat.icon === 'Shield') LucideIcon = Shield;
                  if (cat.icon === 'Binary') LucideIcon = Binary;

                  return (
                    <div
                      key={cat.id}
                      onClick={() => handleCategoryCardClick(cat.id)}
                      className="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-800/80 hover:border-indigo-400 dark:hover:border-slate-700 hover:scale-[1.02] cursor-pointer transition-all flex items-start space-x-4 shadow-sm"
                    >
                      <div className={`p-3.5 rounded-xl ${IconColor} flex-shrink-0`}>
                        <LucideIcon className="h-6 w-6" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-slate-950 dark:text-white">{cat.name}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">{cat.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Platform statistics bento & Testimonials */}
            <Stats />

            {/* Company Specific Learning Pathways Section (Bonus Feature!) */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-100 dark:border-slate-900/60">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="text-[10px] uppercase font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-1 rounded-full border border-indigo-100 dark:border-indigo-900/30">
                  Targeted Corporate Preparation
                </span>
                <h2 className="text-3xl font-extrabold text-slate-950 dark:text-white tracking-tight mt-3">
                  Company-Specific Learning Paths
                </h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1.5">
                  Prepare for job placement drives and cloud architectures with curated syllabus modules.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {COMPANY_PATHS.map((path) => (
                  <div
                    key={path.id}
                    className="p-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800/80 rounded-2xl flex flex-col justify-between hover:shadow-lg hover:border-indigo-400/50 dark:hover:border-slate-700 transition-all shadow-sm"
                  >
                    <div>
                      <div className="flex items-center space-x-2.5 mb-3">
                        <img
                          src={path.logo}
                          alt={path.company}
                          className="h-6 w-6 object-contain"
                        />
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">{path.company} preparation</h4>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{path.description}</p>
                    </div>

                    <button
                      onClick={() => {
                        setSearchQuery(path.company);
                        setCurrentTab('explore');
                      }}
                      className="text-xs text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 font-bold flex items-center space-x-1 cursor-pointer"
                    >
                      <span>Explore preparatory courses</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Footer */}
            <Footer setCurrentTab={setCurrentTab} />
          </div>
        )}

        {/* Explore directory view */}
        {currentTab === 'explore' && (
          <div className="animate-fade-in">
            {loadingCourses ? (
              <div className="flex flex-col justify-center items-center py-32 space-y-4">
                <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-600 border-t-transparent" />
                <p className="text-sm text-slate-500">Loading course directory database...</p>
              </div>
            ) : (
              <CourseExplorer
                courses={courses}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                user={user}
                onSaveToggle={handleSaveToggle}
                onOpenDetails={(course) => {
                  setSelectedCourse(course);
                  setDetailsOpen(true);
                }}
                onOpenAuth={() => setAuthOpen(true)}
              />
            )}
            <Footer setCurrentTab={setCurrentTab} />
          </div>
        )}

        {/* Roadmaps interactive path */}
        {currentTab === 'roadmaps' && (
          <div className="animate-fade-in">
            {loadingCourses ? (
              <div className="flex flex-col justify-center items-center py-32 space-y-4">
                <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-600 border-t-transparent" />
                <p className="text-sm text-slate-500">Preparing learning nodes...</p>
              </div>
            ) : (
              <RoadmapView
                user={user}
                allCourses={courses}
                onToggleNodeCompletion={handleToggleNodeCompletion}
                onOpenAuth={() => setAuthOpen(true)}
                onSelectCourse={(course) => {
                  setSelectedCourse(course);
                  setDetailsOpen(true);
                }}
              />
            )}
            <Footer setCurrentTab={setCurrentTab} />
          </div>
        )}

        {/* AI Tutor Chatbot */}
        {currentTab === 'assistant' && (
          <div className="animate-fade-in">
            <AIAssistant user={user} />
            <Footer setCurrentTab={setCurrentTab} />
          </div>
        )}

        {/* Student Profile Dashboard */}
        {currentTab === 'dashboard' && user && (
          <div className="animate-fade-in">
            <StudentDashboard
              user={user}
              allCourses={courses}
              onRemoveBookmark={handleSaveToggle}
              onOpenDetails={(course) => {
                setSelectedCourse(course);
                setDetailsOpen(true);
              }}
              onUpdateProfile={handleUpdateProfile}
            />
            <Footer setCurrentTab={setCurrentTab} />
          </div>
        )}

        {/* Admin Dashboard Control Panel */}
        {currentTab === 'admin' && user?.isAdmin && (
          <div className="animate-fade-in">
            <AdminDashboard
              user={user}
              courses={courses}
              onAddCourse={handleAddCourseLocal}
              onEditCourse={handleEditCourseLocal}
              onDeleteCourse={handleDeleteCourseLocal}
            />
            <Footer setCurrentTab={setCurrentTab} />
          </div>
        )}
      </main>

      {/* Global Modals */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onAuthSuccess={handleAuthSuccess}
      />

      <CourseDetailsModal
        isOpen={detailsOpen}
        course={selectedCourse}
        onClose={() => setDetailsOpen(false)}
        allCourses={courses}
        user={user}
        onOpenAuth={() => setAuthOpen(true)}
        onSelectCourse={(course) => {
          setSelectedCourse(course);
          setDetailsOpen(true);
        }}
      />
    </div>
  );
}
