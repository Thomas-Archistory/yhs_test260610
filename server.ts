import express from 'express';
import path from 'path';
import multer from 'multer';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

const upload = multer({ dest: 'uploads/' });

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

app.post('/api/recommend', async (req, res) => {
  try {
    const { time, style, situation, additionalRequest } = req.body;

    const prompt = `사용자의 다음 조건에 맞는 추천 메뉴 3가지를 구상해주세요.
- 식사 시간: ${time}
- 음식 스타일: ${style}
- 식사 상황: ${situation || '설정하지 않음'}
- 추가 요청: ${additionalRequest || '없음'}

응답은 반드시 JSON 배열 형태로, 각 항목은 다음 필드를 포함해야 합니다:
- name: (메뉴 이름)
- reason: (추천 이유, 알기 쉬운 말로 1-2문장)
- calories: (예상 칼로리 범위, 예: '500~700kcal')
- tip: (건강하게 먹는 간단한 팁)
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              reason: { type: Type.STRING },
              calories: { type: Type.STRING },
              tip: { type: Type.STRING },
            },
            required: ['name', 'reason', 'calories', 'tip'],
          },
        },
      },
    });

    const text = response.text;
    if (text) {
      res.json(JSON.parse(text));
    } else {
      res.status(500).json({ error: 'No response from AI' });
    }
  } catch (error) {
    console.error('Error generating recommendations:', error);
    res.status(500).json({ error: '추천 생성 중 오류가 발생했습니다.' });
  }
});

app.post('/api/analyze-image', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '이미지가 업로드되지 않았습니다.' });
    }

    const { path: filePath, mimetype } = req.file;

    const fileData = fs.readFileSync(filePath);
    const base64Data = fileData.toString('base64');
    
    // Cleanup the uploaded file
    fs.unlinkSync(filePath);

    const prompt = `이 음식 사진을 보고 다음 정보를 유추해주세요.
정확한 영양 분석이 아니므로, 일상적인 참고용으로 적절한 1인분 기준 추정치를 제공해주세요.

응답은 반드시 JSON 형태로, 다음 필드를 포함해야 합니다:
- name: (사진 속 음식으로 보이는 메뉴명)
- calories: (대략적인 예상 칼로리 범위, 예: '400~600kcal')
- reason: (칼로리 추정 근거, 짧게)
- warning: (반드시 이 문구 포함: "사진만으로 계산한 예상값이므로 실제 칼로리와 다를 수 있습니다. 조리 방식과 양에 따라 크게 달라질 수 있습니다.")
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimetype,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            calories: { type: Type.STRING },
            reason: { type: Type.STRING },
            warning: { type: Type.STRING },
          },
          required: ['name', 'calories', 'reason', 'warning'],
        },
      },
    });

    const text = response.text;
    if (text) {
      res.json(JSON.parse(text));
    } else {
      res.status(500).json({ error: 'No response from AI' });
    }
  } catch (error) {
    console.error('Error analyzing image:', error);
    res.status(500).json({ error: '사진 분석 중 오류가 발생했습니다.' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
