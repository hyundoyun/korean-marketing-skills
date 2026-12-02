# korean-marketing-skills

한국어로 마케팅 글과 페이지를 만드는 사람을 위한 Claude Code 스킬 5개 모음입니다.

네이버 블로그, 스레드, 구글 검색, 전자책처럼 한국 시장에서 실제로 쓰는 채널을 다룹니다. 스킬마다 "무엇을 어떤 순서로 하고, 어떤 숫자를 기준으로 판단하는지"가 적혀 있어서, Claude가 감으로 쓰지 않고 기준에 맞춰 작업합니다.

## 스킬 5개

| 스킬 | 한 줄 설명 |
|---|---|
| [naver-blog-top-format](skills/naver-blog-top-format/SKILL.md) | 네이버 검색 상위 글 18개를 잰 형식 기준(줄 길이·빈 줄·인용구 소제목·굵게·태그)으로 블로그 원고를 쓰고 편집기에 넣는 절차 |
| [threads-writing-rules](skills/threads-writing-rules/SKILL.md) | 스레드 글쓰기 원칙 3가지: 무조건 구어체, AI 티 벗기기, 대놓고 마케팅 티 내지 않기 |
| [no-self-undermining-disclaimers](skills/no-self-undermining-disclaimers/SKILL.md) | 독자에게 내보내는 글에서 신뢰를 깎는 자기 면책·변명 문장을 넣지 않고 걷어 내는 규칙 |
| [search-console-keyword-gaps](skills/search-console-keyword-gaps/SKILL.md) | 구글 서치콘솔 CSV 두 개를 비교해 "이미 노출되지만 전용 글이 없는 키워드"를 기회 순으로 뽑는 방법 |
| [book-interior-design](skills/book-interior-design/SKILL.md) | 베스트셀러 74권 2,334쪽의 내지를 잰 결과로 만든 전자책·종이책 본문 디자인 기준(여백·줄 수·서체·분야별 프리셋) |

## 설치

Claude Code는 `~/.claude/skills/` 아래의 폴더를 스킬로 읽습니다. 두 가지 방법 중 편한 쪽을 쓰면 됩니다.

**방법 1. 필요한 스킬 폴더만 복사**

```bash
git clone https://github.com/hyundoyun/korean-marketing-skills.git
mkdir -p ~/.claude/skills
cp -R korean-marketing-skills/skills/naver-blog-top-format ~/.claude/skills/
```

**방법 2. 여덟 개를 한 번에 복사**

```bash
git clone https://github.com/hyundoyun/korean-marketing-skills.git
mkdir -p ~/.claude/skills
cp -R korean-marketing-skills/skills/* ~/.claude/skills/
```

특정 프로젝트에서만 쓰려면 그 프로젝트의 `.claude/skills/` 아래에 복사합니다. 복사한 뒤 Claude Code를 새로 시작하면 스킬 목록에 나타납니다.

## 이렇게 말하면 됩니다

스킬 이름을 부르지 않아도, 아래처럼 말하면 Claude가 맞는 스킬을 먼저 읽고 작업합니다.

- "이 원고를 네이버 블로그 상위 노출 형식으로 고쳐 줘"
- "스레드 글 초안 써 줘. 주제는 ○○"
- "이 전자책 원고에서 신뢰 깎는 문장 걷어 내 줘"
- "서치콘솔 CSV 줄게. 다음에 쓸 글 키워드 뽑아 줘"
- "자기계발 전자책 내지 디자인 기준 잡아 줘"

## 필요한 것

- Claude Code
- 스크립트를 쓸 때만: `python3`, 그리고 브라우저 자동화용 `ego-browser` CLI (`naver-blog-top-format/scripts`). 스크립트 없이도 스킬 문서의 기준과 절차는 그대로 쓸 수 있습니다.

## 지키는 원칙

- 후기·성과·숫자·사례는 지어내지 않습니다. 자료가 없으면 사용자에게 요청합니다.
- 로그인·비밀번호·결제는 사용자가 직접 합니다. 블로그 발행처럼 되돌리기 어려운 동작은 사용자 승인 뒤에만 합니다.
- 다른 사람의 글·책에서는 형식과 수치만 배우고 문장·이미지는 옮기지 않습니다.

## 기여

새 스킬 제안, 기존 스킬 개선, 번역 모두 환영합니다. 방법은 [CONTRIBUTING.md](CONTRIBUTING.md)에 있고, 처음 손대기 좋은 일은 [docs/first-issues.md](docs/first-issues.md)에 모아 두었습니다.

## 라이선스

[MIT](LICENSE)

## English summary

`korean-marketing-skills` is a set of five Claude Code skills for people who write and build marketing content in Korean.

- Channels covered: Naver Blog, Threads, Google Search Console, and e-books.
- Each skill is a `SKILL.md` with concrete procedures and measured thresholds (for example, line length and heading counts taken from top-ranking Naver Blog posts, or page margins measured across 74 best-selling Korean books).
- Shared rules: never invent testimonials or numbers, leave logins and publishing approval to the user, and learn only format and measurements from other people's work.
- Install by copying any folder under `skills/` into `~/.claude/skills/`.
- The skill documents are in Korean. English translations are welcome; see `CONTRIBUTING.md` and `docs/first-issues.md`.
- License: MIT.
