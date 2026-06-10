import React, { useState } from 'react';
import { Home } from './components/Home';
import { Help } from './components/Help';
import { InputForm } from './components/InputForm';
import { Results } from './components/Results';
import type { UserInput, Recommendation, ImageAnalysis } from './types';

type Screen = 'home' | 'help' | 'input' | 'results';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [userInput, setUserInput] = useState<UserInput | undefined>(undefined);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [imageAnalysis, setImageAnalysis] = useState<ImageAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchRecommendations = async (data: UserInput, imageFile: File | null) => {
    setIsLoading(true);
    try {
      setUserInput(data);
      
      // Parallel requests if image is present
      const reqs: Promise<any>[] = [
        fetch('/api/recommend', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        }).then(res => res.json())
      ];

      if (imageFile) {
        const formData = new FormData();
        formData.append('image', imageFile);
        reqs.push(
          fetch('/api/analyze-image', {
            method: 'POST',
            body: formData,
          }).then(res => res.json())
        );
      } else {
        setImageAnalysis(null);
      }

      const results = await Promise.all(reqs);
      
      const recResult = results[0];
      if (Array.isArray(recResult)) {
        setRecommendations(recResult);
      }

      if (imageFile && results[1] && !results[1].error) {
        setImageAnalysis(results[1]);
      }

      setCurrentScreen('results');
    } catch (err) {
      console.error(err);
      alert('오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    if (userInput) {
      // Re-fetch recommendations but keep the image analysis if we had one
      // In a real app we might not keep the image or might re-upload, 
      // but for MVP we just re-fetch menus.
      fetchRecommendations(userInput, null);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans selection:bg-orange-100 selection:text-orange-900">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 
            className="text-xl font-bold tracking-tight text-gray-900 cursor-pointer"
            onClick={() => setCurrentScreen('home')}
          >
            🍽️ 오늘 메뉴 뭐먹지
          </h1>
          {currentScreen !== 'help' && currentScreen !== 'home' && (
            <button
              onClick={() => setCurrentScreen('help')}
              className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
            >
              사용 방법
            </button>
          )}
        </div>
      </header>

      <main className="pt-8">
        {currentScreen === 'home' && (
          <Home 
            onStart={() => setCurrentScreen('input')} 
            onHelp={() => setCurrentScreen('help')} 
          />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('home')} />
        )}
        
        {currentScreen === 'input' && (
          <InputForm 
            initialData={userInput}
            onBack={() => setCurrentScreen('home')}
            onSubmit={fetchRecommendations}
            isLoading={isLoading}
          />
        )}
        
        {currentScreen === 'results' && (
          <Results 
            recommendations={recommendations}
            imageAnalysis={imageAnalysis}
            userInput={userInput!}
            onRetry={handleRetry}
            onEdit={() => setCurrentScreen('input')}
          />
        )}
      </main>
    </div>
  );
}
