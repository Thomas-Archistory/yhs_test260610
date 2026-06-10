import React from 'react';

interface HomeProps {
  onStart: () => void;
  onHelp: () => void;
}

export function Home({ onStart, onHelp }: HomeProps) {
  return (
    <div className="flex flex-col items-center justify-center p-6 text-center space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 leading-tight">
          오늘 뭐 먹을지<br />
          추천해 드릴게요!
        </h1>
        <p className="text-lg text-gray-600">
          원하는 조건에 맞는 메뉴 3가지와<br />
          음식 사진으로 칼로리를 추정해 드립니다.
        </p>
      </div>
      
      <div className="flex flex-col w-full max-w-sm space-y-3">
        <button
          onClick={onStart}
          className="w-full py-4 text-lg font-semibold text-white bg-orange-500 hover:bg-orange-600 rounded-2xl shadow-lg hover:shadow-xl transition-all"
        >
          오늘 메뉴 추천받기
        </button>
        <button
          onClick={onHelp}
          className="w-full py-3 text-base font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-2xl transition-all"
        >
          사용 방법 보기
        </button>
      </div>
    </div>
  );
}
