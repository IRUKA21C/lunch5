import React, { useState, useEffect } from 'react';
import { Search, Settings, Utensils, ChevronLeft } from 'lucide-react';
import SchoolSearch from './components/SchoolSearch';
import MenuDisplay from './components/MenuDisplay';
import AllergySettings from './components/AllergySettings';

function App() {
  const [activeTab, setActiveTab] = useState('search'); // 'search' | 'settings'
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [selectedAllergies, setSelectedAllergies] = useState([]);

  // Load allergies from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('allergySettings');
    if (saved) {
      try {
        setSelectedAllergies(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved allergies", e);
      }
    }
  }, []);

  // Save allergies to local storage whenever they change
  useEffect(() => {
    localStorage.setItem('allergySettings', JSON.stringify(selectedAllergies));
  }, [selectedAllergies]);

  const toggleAllergy = (id) => {
    setSelectedAllergies(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const handleSelectSchool = (school) => {
    setSelectedSchool(school);
  };

  const handleBackToSearch = () => {
    setSelectedSchool(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center py-8 px-4 font-sans text-gray-800">

      {/* App Header */}
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-2">
          오늘의 급식
        </h1>
        <p className="text-sm text-gray-500">학교 급식과 알레르기 정보를 한눈에</p>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-md pb-24">
        {activeTab === 'search' && (
          <>
            {!selectedSchool ? (
              <SchoolSearch onSelectSchool={handleSelectSchool} />
            ) : (
              <div className="relative">
                <button
                  onClick={handleBackToSearch}
                  className="absolute -top-10 left-0 flex items-center text-sm text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <ChevronLeft size={16} /> 다른 학교 검색
                </button>
                <MenuDisplay
                  schoolInfo={selectedSchool}
                  selectedAllergies={selectedAllergies}
                />
              </div>
            )}
          </>
        )}

        {activeTab === 'settings' && (
          <AllergySettings
            selectedAllergies={selectedAllergies}
            onToggleAllergy={toggleAllergy}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white/90 backdrop-blur-lg border border-white/50 shadow-xl rounded-full px-6 py-3 flex items-center space-x-8 z-50">
        <button
          onClick={() => setActiveTab('search')}
          className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'search' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <Utensils size={24} />
          <span className="text-[10px] font-medium">급식 확인</span>
        </button>
        <div className="w-px h-8 bg-gray-200"></div>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'settings' ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
        >
          <Settings size={24} />
          <span className="text-[10px] font-medium">알레르기 설정</span>
        </button>
      </nav>

    </div>
  );
}

export default App;
