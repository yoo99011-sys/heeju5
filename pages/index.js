import React, { useState } from 'react';

export default function Home() {
  const [storyText, setStoryText] = useState('');
  const [summary, setSummary] = useState('여기에 요약 결과가 표시됩니다.');
  const [isLoading, setIsLoading] = useState(false);

  const summarizeStory = async () => {
    if (!storyText.trim()) {
      alert('요약할 소설 텍스트를 입력해주세요.');
      return;
    }

    setIsLoading(true);
    setSummary('요약 중입니다... 잠시만 기다려주세요.');

    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: storyText }),
      });

      const data = await response.json();

      if (response.ok) {
        setSummary(data.summary);
      } else {
        setSummary(`오류 발생: ${data.error || 'API 호출에 실패했습니다.'}`);
      }
    } catch (error) {
      setSummary(`네트워크 오류가 발생했습니다: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial' }}>
      <h1>AI 소설 요약 웹 앱 (OpenAI API)</h1>
      <p>요약하고 싶은 소설 텍스트를 입력하고 버튼을 눌러주세요.</p>
      
      <textarea
        value={storyText}
        onChange={(e) => setStoryText(e.target.value)}
        placeholder="여기에 소설 텍스트를 붙여넣으세요..."
        rows="10"
        style={{ width: '100%', padding: '10px', marginBottom: '15px' }}
      />
      
      <button 
        onClick={summarizeStory}
        disabled={isLoading}
        style={{ padding: '10px 20px', fontSize: '16px', cursor: isLoading ? 'not-allowed' : 'pointer' }}
      >
        {isLoading ? '요약 중...' : '소설 요약 시작'}
      </button>

      <div style={{ marginTop: '30px', borderTop: '1px solid #ccc', paddingTop: '20px' }}>
        <h2>요약 결과</h2>
        <pre style={{ whiteSpace: 'pre-wrap', backgroundColor: '#f4f4f4', padding: '15px', borderRadius: '5px' }}>
          {summary}
        </pre>
      </div>
    </div>
  );
}