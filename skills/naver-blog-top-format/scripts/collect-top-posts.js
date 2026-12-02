// 네이버 블로그 검색 상위 글(검색어마다 5개)의 형식을 재서 JSON으로 저장한다.
// 직접 실행하지 않는다. collect-top-posts.sh가 __OUT__(저장 폴더)·__KEYS__(검색어 목록)·__PROFILE__(브라우저 프로필 이름)을 채워 ego-browser nodejs로 넘긴다.
// 재는 것: 글자 수, 문단·빈 줄, 줄 길이, 사진 수, 정렬, 굵게, 인용구·소제목, 구성 흐름, 첫 18줄, 끝 8줄, 태그 칸 태그
const fs = await import("node:fs");
const path = await import("node:path");
const OUT = __OUT__, KEYS = __KEYS__, PROFILE = __PROFILE__;
if (!KEYS.length) throw new Error("검색어가 없습니다");
fs.mkdirSync(OUT, { recursive: true });
const prof = PROFILE ? (await profiles()).find((p) => p.name === PROFILE) : undefined;
const task = await taskSpace("naver blog reference analysis", prof ? { profileId: prof.id } : undefined);
const page = task.page("p1");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const seen = new Set();
for (const q of KEYS) {
  await page.goto("https://search.naver.com/search.naver?ssc=tab.blog.all&query=" + encodeURIComponent(q), { timeout: 30000 });
  await wait(2500);
  const links = await page.evaluate(() => {
    const out = [];
    for (const a of document.querySelectorAll("a[href*='blog.naver.com/']")) {
      const m = /blog\.naver\.com\/([A-Za-z0-9_-]+)\/(\d{9,})/.exec(a.href);
      if (m && !out.some((x) => x.logNo === m[2])) out.push({ blogId: m[1], logNo: m[2] });
      if (out.length >= 5) break;
    }
    return out;
  });
  let rank = 0;
  for (const l of links) {
    rank++;
    const k = l.blogId + "/" + l.logNo;
    if (seen.has(k)) { results.push({ q, rank, dup: k }); continue; }
    seen.add(k);
    await page.goto(`https://blog.naver.com/PostView.naver?blogId=${l.blogId}&logNo=${l.logNo}`, { timeout: 30000 });
    await wait(2500);
    const d = await page.evaluate(() => {
      const comps = [...document.querySelectorAll(".se-main-container .se-component")];
      const kind = (c) => [...c.classList].find((x) => /^se-(text|image|imageGroup|imageStrip|quotation|sectionTitle|horizontalLine|sticker|oglink|table|video|map|placesMap|oembed|code|material)$/.test(x))?.slice(3) || "etc";
      const paras = [...document.querySelectorAll(".se-main-container .se-text-paragraph")];
      const lines = paras.map((p) => p.innerText.replace(/​/g, "").trim());
      const align = paras.map((p) => [...p.classList].find((x) => x.startsWith("se-text-paragraph-align-")) || "left").reduce((a, x) => (a[x] = (a[x] || 0) + 1, a), {});
      const sizes = [...document.querySelectorAll(".se-main-container .se-text-paragraph span[class*=se-fs]")].map((s) => [...s.classList].find((x) => /^se-fs/.test(x))).reduce((a, x) => (a[x] = (a[x] || 0) + 1, a), {});
      const bold = document.querySelectorAll(".se-main-container b, .se-main-container strong, .se-main-container [style*='font-weight']").length;
      const colors = new Set([...document.querySelectorAll(".se-main-container .se-text-paragraph span[style*=color]")].map((s) => s.style.color)).size;
      const nonEmpty = lines.filter(Boolean);
      const seq = comps.map(kind);
      // 구조 요약: 연속 같은 종류는 묶기
      const flow = []; for (const k of seq) { if (flow.at(-1)?.[0] === k) flow.at(-1)[1]++; else flow.push([k, 1]); }
      return {
        title: document.querySelector(".se-title-text, .pcol1")?.innerText.trim(),
        date: document.querySelector(".se_publishDate, .date")?.innerText.trim(),
        chars: nonEmpty.join("").replace(/\s/g, "").length,
        paragraphs: lines.length, empty: lines.length - nonEmpty.length,
        avgLine: Math.round(nonEmpty.reduce((a, l) => a + l.length, 0) / Math.max(1, nonEmpty.length)),
        maxLine: Math.max(0, ...nonEmpty.map((l) => l.length)),
        images: document.querySelectorAll(".se-main-container .se-image-resource, .se-main-container img.se-image-resource").length,
        align, sizes, bold, colors,
        flow: flow.map(([k, n]) => n > 1 ? `${k}×${n}` : k).join(" > ").slice(0, 900),
        head: lines.slice(0, 18),
        headings: [...document.querySelectorAll(".se-main-container .se-quotation, .se-main-container .se-sectionTitle")].map((e) => e.innerText.replace(/\s+/g, " ").trim()).slice(0, 12),
        tail: nonEmpty.slice(-8),
        tags: [...document.querySelectorAll(".post_tag a, .wrap_tag a, [class*=tag] a")].map((a) => a.innerText.trim()).filter((t) => t.startsWith("#")).slice(0, 20),
      };
    });
    results.push({ q, rank, blogId: l.blogId, logNo: l.logNo, url: `https://blog.naver.com/${l.blogId}/${l.logNo}`, ...d });
    console.log(q, rank, l.blogId, d.title?.slice(0, 30), d.chars, "자", d.images, "장");
    await wait(1500 + Math.random() * 1500);
  }
}
fs.writeFileSync(path.join(OUT, "naver-top-posts-" + new Date().toISOString().slice(0, 10) + ".json"), JSON.stringify(results, null, 1));
await task.finish({ keep: [] });
console.log("saved", results.length);
