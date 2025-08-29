
import React, { useState, useEffect, useCallback } from 'react';
import { AppInfo } from './types';
import { generateAppsData } from './services/geminiService';
import { getApps, saveApps, getAdminMode, saveAdminMode } from './services/localStorageService';
import Header from './components/Header';
import AppCard from './components/AppCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorDisplay from './components/ErrorDisplay';
import Footer from './components/Footer';
import AppFormModal from './components/AppFormModal';

const App: React.FC = () => {
  const [apps, setApps] = useState<AppInfo[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingApp, setEditingApp] = useState<AppInfo | null>(null);
  const [isAdminMode, setIsAdminMode] = useState<boolean>(() => getAdminMode());

  useEffect(() => {
    const fetchApps = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const localApps = getApps();
        if (localApps && localApps.length > 0) {
          setApps(localApps);
        } else {
          const generatedApps = await generateAppsData();
          const appsWithIds = generatedApps.map((app, index) => ({ ...app, id: `${Date.now()}-${index}` }));
          setApps(appsWithIds);
          saveApps(appsWithIds);
        }
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('An unknown error occurred.');
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchApps();
  }, []);
  
  const handleToggleAdminMode = useCallback(() => {
    const newAdminMode = !isAdminMode;
    setIsAdminMode(newAdminMode);
    saveAdminMode(newAdminMode);
  }, [isAdminMode]);

  const handleOpenModal = (app: AppInfo | null = null) => {
    setEditingApp(app);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingApp(null);
  };

  const handleSaveApp = (appToSave: Omit<AppInfo, 'id'> & { id?: string }) => {
    let updatedApps;
    if (appToSave.id) {
      // Editing existing app
      updatedApps = apps.map(app => app.id === appToSave.id ? { ...app, ...appToSave } : app);
    } else {
      // Adding new app
      const newApp = { ...appToSave, id: `${Date.now()}` };
      updatedApps = [...apps, newApp];
    }
    setApps(updatedApps);
    saveApps(updatedApps);
    handleCloseModal();
  };

  const handleDeleteApp = useCallback((appId: string) => {
    if (window.confirm('Are you sure you want to delete this app?')) {
      const updatedApps = apps.filter(app => app.id !== appId);
      setApps(updatedApps);
      saveApps(updatedApps);
    }
  }, [apps]);

  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }
    if (error) {
      return <ErrorDisplay message={error} />;
    }
    if (apps.length === 0) {
        return <p className="text-center text-slate-400">No apps found. {isAdminMode ? 'Click "Add New App" to get started!' : ''}</p>
    }
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {apps.map((app) => (
          <AppCard 
            key={app.id} 
            app={app} 
            isAdminMode={isAdminMode}
            onEdit={() => handleOpenModal(app)} 
            onDelete={() => handleDeleteApp(app.id)}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 text-gray-200 font-sans">
      <Header onAddNew={() => handleOpenModal(null)} isAdminMode={isAdminMode} />
      <main className="container mx-auto px-4 py-8 md:px-8 md:py-12">
        {renderContent()}
      </main>
      <Footer isAdminMode={isAdminMode} onToggleAdminMode={handleToggleAdminMode} />
      {isModalOpen && isAdminMode && (
        <AppFormModal 
          app={editingApp} 
          onClose={handleCloseModal} 
          onSave={handleSaveApp} 
        />
      )}
    </div>
  );
};

export default App;
