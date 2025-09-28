# 🤖 AI 소설 요약 웹앱 (OpenAI)

Next.js와 OpenAI API를 사용한 소설 텍스트 요약 웹 애플리케이션입니다.

## 🚀 기능

- 소설 텍스트를 입력하면 AI가 구조화된 요약을 생성
- 줄거리, 장소, 설정 정보를 마크다운 표 형식으로 출력
- Vercel에 최적화된 배포 설정

## 🛠️ 기술 스택

- **Frontend**: Next.js, React
- **AI**: OpenAI GPT API (gpt-3.5-turbo)
- **Deployment**: Vercel

## 📦 설치 및 실행

```bash
# 패키지 설치
npm install

# 환경 변수 설정
cp .env.example .env.local
# .env.local 파일에 실제 OPENAI_API_KEY 입력

# 개발 서버 실행
npm run dev
```

## 🚀 배포 (Vercel)

1. GitHub에 레포지토리 생성 및 코드 푸시
2. Vercel에서 GitHub 레포지토리 연결
3. 환경 변수 `OPENAI_API_KEY` 설정
4. 자동 배포 완료!

## 📋 API 키 발급

OpenAI Platform에서 API 키를 발급받으세요:
https://platform.openai.com/api-keys

⚠️ **주의**: OpenAI API는 유료 서비스입니다. 사용량에 따라 요금이 부과됩니다.

## 📄 라이선스

MIT License