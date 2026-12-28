# DAILY BRIEFING

RDA 직원용 데일리 뉴스 브리핑 웹앱 (비공식) · 연구정책국 연구정책과

## 구조

```
src/            화면 원본 (index.html = 모바일, pc.html = PC, app.js · app.css = 공통)
tools/build.py  src → public 빌드 (글꼴 잘라내기 + 캐릭터 그림 파일로 풀기)
tools/imgs.json 이삭이·새싹이·전설 그림 (도감 추가 시 여기에 넣고 다시 빌드)
public/         배포되는 결과물 (Vercel)
```

## 빌드

```
pip install fonttools brotli
python3 tools/build.py
```

## 진행 상황

- [x] 1단계: 시안 → 앱 화면
- [x] 2단계: 네이버 뉴스 검색 연결 (`/api/news`, 농진청 주요 소식은 `/api/rda`)
- [x] 3단계: Supabase 저장 — PC·휴대폰 동기화(`/api/sync`), 팀 스크랩함(`/api/team`)
- [x] 4단계: Vercel 배포
- [x] 농진청 기사 검색 (`/api/search`, 농진청 소식 화면 맨 위 검색창 · 최근 3개월)
- [x] 농진청 기사 통계 닫음 (2026-12, 네이버 뉴스 검색 API 정책 변경). 저장된 `stat_days`는 기사 검색에서 계속 씀
- [x] 네이버 새 규격 대응: 2027-01-25 15:30부터 자동 전환, 미리 시험하려면 환경변수 `NAVER_SPEC=new`

### 이따가 할 일
- [ ] 카카오 개발자 사이트 앱 등록 → Vercel 환경변수 KAKAO_JS_KEY (코드는 준비됨: 키가 있으면 카카오톡 카드 메시지로 바로 공유, 없으면 휴대폰 공유 창)
- [ ] 앱 점검하면서 나온 수정 사항 반영
