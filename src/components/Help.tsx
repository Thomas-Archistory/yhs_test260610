import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  return (
    <div className="flex flex-col p-6 max-w-2xl mx-auto w-full animate-in slide-in-from-bottom-4 duration-300">
      <button 
        onClick={onBack}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6 w-fit transition-colors"
      >
        <ArrowLeft className="w-5 h-5 mr-1" />
        돌아가기
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-8">앱 사용 방법</h1>

      <div className="space-y-8">
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold mb-3 flex items-center">
            <span className="bg-orange-100 text-orange-600 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">1</span>
            어떤 정보를 입력하면 좋을까요?
          </h2>
          <p className="text-gray-600 mb-4 ml-11">
            식사 시간(아침, 점심 등)과 원하는 음식 스타일(가벼운 것, 매운 것 등)을 고른 후, 더 필요한 사항은 추가 요청칸에 자유롭게 적어주세요.
          </p>
          <div className="bg-gray-50 rounded-xl p-4 ml-11 text-sm text-gray-600">
            <strong>입력 예시:</strong><br />
            "맵지 않은 메뉴로 추천해줘"<br />
            "다이어트 중이라 가볍게 먹고 싶어"<br />
            "비 오는 날 어울리는 따뜻한 국물"
          </div>
        </section>

        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold mb-3 flex items-center">
            <span className="bg-orange-100 text-orange-600 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">2</span>
            음식 사진은 어떻게 찍나요?
          </h2>
          <p className="text-gray-600 ml-11">
            음식이 너무 멀지 않게, 밝은 곳에서 전체적으로 잘 보이게 찍어주세요. 너무 많은 음식이 섞여 있거나 일부만 보이면 분석이 어려울 수 있습니다.
          </p>
        </section>

        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold mb-3 flex items-center text-red-600">
            <span className="bg-red-50 text-red-600 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm font-bold">!</span>
            칼로리 결과 주의사항
          </h2>
          <p className="text-gray-600 ml-11">
            이 앱에서 제공하는 칼로리 정보는 사진만으로 분석한 <strong className="text-gray-900">참고용 추정치</strong>입니다. 실제 재료의 양이나 조리법에 따라 오차가 있을 수 있으니, 의료나 전문적인 식단 관리용으로 사용하지 마세요.
          </p>
        </section>

        <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-semibold mb-3 flex items-center">
            <span className="bg-orange-100 text-orange-600 w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">3</span>
            추천 결과를 어떻게 활용하나요?
          </h2>
          <p className="text-gray-600 ml-11">
            마음에 드는 추천 메뉴가 없다면 '다시 추천받기'를 눌러 새로운 메뉴를 받아보세요. 추천 결과는 '결과 복사하기' 버튼으로 쉽게 복사해서 친구나 가족에게 공유할 수 있습니다.
          </p>
        </section>
      </div>
    </div>
  );
}
