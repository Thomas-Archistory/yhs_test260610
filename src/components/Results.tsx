import React, { useState } from 'react';
import { Copy, RefreshCw, Edit3, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import type { Recommendation, ImageAnalysis, UserInput } from '../types';

interface ResultsProps {
  recommendations: Recommendation[];
  imageAnalysis: ImageAnalysis | null;
  userInput: UserInput;
  onRetry: () => void;
  onEdit: () => void;
}

export function Results({ recommendations, imageAnalysis, userInput, onRetry, onEdit }: ResultsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    let text = '오늘의 메뉴 추천 결과입니다!\n\n';
    
    recommendations.forEach((rec, idx) => {
      text += `${idx + 1}. ${rec.name}\n`;
      text += `💡 추천 이유: ${rec.reason}\n`;
      text += `🔥 예상 칼로리: ${rec.calories}\n`;
      text += `📝 꿀팁: ${rec.tip}\n\n`;
    });

    if (imageAnalysis) {
      text += `--- 사진 분석 결과 ---\n`;
      text += `📸 추정 메뉴: ${imageAnalysis.name}\n`;
      text += `🔥 예상 칼로리: ${imageAnalysis.calories}\n`;
      text += `ℹ️ ${imageAnalysis.warning}\n`;
    }

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="flex flex-col p-6 max-w-3xl mx-auto w-full animate-in fade-in duration-500 pb-24">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">오늘의 추천 메뉴</h1>
          <p className="text-gray-500">
            {userInput.time} • {userInput.style} 
            {userInput.situation ? ` • ${userInput.situation}` : ''}
          </p>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors"
        >
          {copied ? <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" /> : <Copy className="w-4 h-4 mr-2" />}
          {copied ? '복사 완료!' : '결과 복사하기'}
        </button>
      </div>

      <div className="space-y-6 mb-10">
        {recommendations.map((rec, index) => (
          <div key={index} className="bg-white border text-left border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-2 h-full bg-orange-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-bold text-gray-900">
                {index + 1}. {rec.name}
              </h2>
              <span className="bg-orange-50 text-orange-700 text-sm font-semibold px-3 py-1 rounded-full whitespace-nowrap ml-4">
                {rec.calories}
              </span>
            </div>
            
            <div className="space-y-3 text-gray-700 mt-4">
              <div>
                <p className="font-semibold text-sm text-gray-500 mb-1">추천 이유</p>
                <p>{rec.reason}</p>
              </div>
              <div className="bg-orange-50/50 rounded-lg p-3 mt-4 border border-orange-100/50">
                <p className="font-semibold text-sm text-orange-800 mb-1 flex items-center">
                  식사 팁
                </p>
                <p className="text-sm text-orange-900/80">{rec.tip}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {imageAnalysis && (
        <div className="mb-10">
          <h2 className="text-xl font-bold text-gray-900 mb-4">📷 사진 분석 결과</h2>
          <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-6 relative">
            <h3 className="text-lg font-bold text-blue-900 mb-2">{imageAnalysis.name}</h3>
            <p className="text-blue-800 font-medium mb-3">예상 칼로리: {imageAnalysis.calories}</p>
            <p className="text-blue-900/80 text-sm mb-4">{imageAnalysis.reason}</p>
            
            <div className="bg-white/60 p-3 rounded-lg flex items-start text-sm text-gray-600 border border-blue-100">
              <AlertCircle className="w-5 h-5 text-gray-400 mr-2 flex-shrink-0 mt-0.5" />
              <p>{imageAnalysis.warning}</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-8 border-t border-gray-100">
        <button
          onClick={onRetry}
          className="flex-1 py-4 text-center text-lg font-semibold text-white bg-orange-500 hover:bg-orange-600 rounded-xl shadow transition-colors flex items-center justify-center"
        >
          <RefreshCw className="w-5 h-5 mr-2" />
          같은 조건으로 다시 추천받기
        </button>
        <button
          onClick={onEdit}
          className="flex-1 py-4 text-center text-lg font-semibold text-gray-700 bg-white border border-gray-300 hover:bg-gray-50 rounded-xl transition-colors flex items-center justify-center"
        >
          <Edit3 className="w-5 h-5 mr-2" />
          입력 수정하기
        </button>
      </div>
    </div>
  );
}
