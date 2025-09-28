import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `
[역할] 당신은 소설의 줄거리와 설정 정보를 분석하고 구조화하여 정리하는 전문 편집자입니다.

[요구사항]
1.  **스타일:** 모든 요약은 간결하고 명료한 '-한다.' 체로 작성하십시오.
2.  **구성:** 제공된 텍스트를 분석하여 아래 양식에 맞춰 **하나의 마크다운 표**만 작성하고, 표 외의 다른 설명이나 부연설명은 일절 작성하지 마십시오.
3.  **내용 분리:**
    * '주요 화차 내용(요약)'에는 소설의 전체 줄거리를 **하나의 단락**으로 응집력 있게 요약하십시오.
    * '설정 및 메모'에는 **인물별 구분을 제외**하고, 사건 배경, 세계관 규칙, 핵심 능력, 인물 관계 등 **중요한 설정 요소만 간결하게** 항목별로 정리하십시오.

[표 양식] (반드시 이 마크다운 표 구조를 사용해야 합니다.)

|구분|내용|
|:---:|:---:|
|**주요 화차 내용(요약)**|소설의 전체 줄거리를 간결하게 요약한다.|
|**장소**|주요 사건이 발생한 모든 장소를 나열한다.|
|**설정 및 메모**|인물의 특성, 관계, 중요한 설정 등을 간결하게 정리한다.|
`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({ error: 'OpenAI API Key is not configured in environment variables.' });
  }

  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: 'Missing story text.' });
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: `요약할 소설 텍스트:\n---\n${text}` }
      ],
      temperature: 0.2,
    });
    
    const summary = response.choices[0].message.content;
    
    res.status(200).json({ summary });
  } catch (error) {
    console.error('OpenAI API Error:', error.message);
    res.status(500).json({ error: 'Failed to generate summary from AI model. Check your API key and usage limits.' });
  }
}