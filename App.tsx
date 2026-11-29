import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { handleGoogleRedirect } from './lib/googleAuth';
import Header from './components/Header';
import Studio from './pages/Studio';
import { Toaster } from './components/Toaster';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    handleGoogleRedirect();
    // Simulate loading for smooth entrance
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#0B0D13] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0B0D13] text-white overflow-x-hidden">
        <Header />
        <main className="pt-20">
          <Routes>
            <Route path="/" element={<Studio />} />
          </Routes>
        </main>
        <Toaster />
      </div>
    </BrowserRouter>
  );
}

export default App;
