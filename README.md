# 리안마케팅 공식 홈페이지

GitHub Pages(커스텀 도메인)로 배포되는 리안마케팅 홈페이지입니다.

- https://lianmarketing.com/
- https://lianmarketing.com/diagnosis/ — 병원 네이버 마케팅 무료 진단 페이지

원본 파일은 워크스페이스 `lian-marketing-site/`에 있으며, 수정 후 이 폴더로 복사해 커밋합니다.

- `CNAME` — 커스텀 도메인 `lianmarketing.com` (이 파일이 있어야 Pages가 도메인을 유지합니다)
- `diagnosis/index.html` — 무료 진단 랜딩. 워크스페이스 `work/aa-school-hw5/landing/index.html`을 `work/lian-diagnosis-page/build.py`로 변환해 만듭니다(데모 문구 제거, 메인 홈페이지 연결, 메일 보내기·내용 복사 모달).
- 도메인을 바꿀 때 함께 고칠 곳: `CNAME`, `index.html`·`diagnosis/index.html`의 canonical·og:url, `robots.txt`의 `Sitemap:`, `sitemap.xml`의 `<loc>`
