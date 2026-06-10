import React, { useState, useRef } from 'react';
import { ArrowLeft, Upload, X, Loader2 } from 'lucide-react';
import type { UserInput } from '../types';

const TIME_OPTIONS = ['아침', '점심', '저녁', '야식'];
const STYLE_OPTIONS = ['가볍게 먹고 싶어요', '든든하게 먹고 싶어요', '매운 음식이 좋아요', '건강하게 먹고 싶어요', '칼로리를 낮추고 싶어요', '한식이 좋아요', '양식이 좋아요', '중식이 좋아요', '일식이 좋아요'];
const SITUATION_OPTIONS = ['혼밥', '가족 식사', '친구와 식사', '회사 점심', '집에서 간단히'];

interface InputFormProps {
  initialData?: UserInput;
  onBack: () => void;
  onSubmit: (data: UserInput, imageFile: File | null) => void;
  isLoading: boolean;
}

export function InputForm({ initialData, onBack, onSubmit, isLoading }: InputFormProps) {
  const [time, setTime] = useState(initialData?.time || '');
  const [style, setStyle] = useState(initialData?.style || '');
  const [situation, setSituation] = useState(initialData?.situation || '');
  const [additionalRequest, setAdditionalRequest] = useState(initialData?.additionalRequest || '');
  
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  const [error, setError] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!time || !style) {
      setError('식사 시간과 음식 스타일을 선택해 주세요.');
      return;
    }
    setError('');
    onSubmit({ time, style, situation, additionalRequest }, imageFile);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col p-6 max-w-2xl mx-auto w-full animate-in slide-in-from-bottom-4 duration-300 pb-24">
      <button 
        onClick={onBack}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6 w-fit transition-colors"
      >
        <ArrowLeft className="w-5 h-5 mr-1" />
        돌아가기
      </button>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">어떤 음식을 찾으세요?</h1>
      <p className="text-gray-500 mb-8">원하는 음식 분위기를 선택하면 더 잘 추천할 수 있어요.</p>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        <section>
          <label className="block text-lg font-semibold text-gray-900 mb-3">
            식사 시간 <span className="text-orange-500">*</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {TIME_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setTime(opt)}
                className={`px-4 py-2 rounded-full border transition-colors ${
                  time === opt 
                    ? 'bg-orange-500 text-white border-orange-500' 
                    : 'bg-white text-gray-700 border-gray-200 hover:border-orange-200'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </section>

        <section>
          <label className="block text-lg font-semibold text-gray-900 mb-3">
            음식 스타일 <span className="text-orange-500">*</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {STYLE_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setStyle(opt)}
                className={`px-4 py-2 rounded-full border transition-colors ${
                  style === opt 
                    ? 'bg-orange-500 text-white border-orange-500' 
                    : 'bg-white text-gray-700 border-gray-200 hover:border-orange-200'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </section>

        <section>
          <label className="block text-lg font-semibold text-gray-900 mb-3">
            식사 상황 <span className="text-gray-400 text-sm font-normal ml-2">(선택)</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {SITUATION_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSituation(opt)}
                className={`px-4 py-2 rounded-full border transition-colors ${
                  situation === opt 
                    ? 'bg-orange-500 text-white border-orange-500' 
                    : 'bg-white text-gray-700 border-gray-200 hover:border-orange-200'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </section>

        <section>
          <label htmlFor="additionalRequest" className="block text-lg font-semibold text-gray-900 mb-3">
            추가 요청 <span className="text-gray-400 text-sm font-normal ml-2">(선택)</span>
          </label>
          <textarea
            id="additionalRequest"
            value={additionalRequest}
            onChange={(e) => setAdditionalRequest(e.target.value)}
            placeholder="다이어트 중이라 가볍게 먹고 싶어, 비가 와서 따뜻한 국물이 좋아 등 자유롭게 적어주세요!"
            className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none resize-none h-24 transition-shadow bg-white"
          />
        </section>

        <section>
          <label className="block text-lg font-semibold text-gray-900 mb-3">
            음식 사진 업로드 <span className="text-gray-400 text-sm font-normal ml-2">(선택, 칼로리 추정용)</span>
          </label>
          
          <input 
            type="file" 
            accept="image/*" 
            ref={fileInputRef} 
            onChange={handleImageChange} 
            className="hidden" 
            id="image-upload" 
          />
          
          {imagePreview ? (
            <div className="relative inline-block mt-2">
              <img src={imagePreview} alt="Upload preview" className="w-32 h-32 object-cover rounded-xl border border-gray-200" />
              <button
                type="button"
                onClick={removeImage}
                className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow border border-gray-100 hover:bg-gray-100 transition-colors text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 hover:border-orange-300 transition-colors bg-white mt-2"
            >
              <Upload className="w-8 h-8 mb-3 text-gray-400" />
              <span className="font-medium text-gray-700">여기를 눌러 사진 선택</span>
              <span className="text-sm mt-1">음식 사진을 올리면 예상 칼로리를 알려드려요</span>
            </button>
          )}
        </section>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 text-lg font-semibold text-white bg-orange-500 hover:bg-orange-600 rounded-2xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-6 h-6 mr-2 animate-spin" />
              추천 메뉴를 고르는 중이에요...
            </>
          ) : '추천 받기'}
        </button>
      </form>
    </div>
  );
}
