async function loadPosts() {
  try {
    const res = await fetch("https://api.github.com/repos/Ali-1231219/Sudan-Montil-News-/contents/content/posts");
    const files = await res.json();
    if (!Array.isArray(files)) return;
    let html = "";
    for (const f of files.reverse()) {
      if (!f.name.endsWith(".md")) continue;
      const r = await fetch(f.download_url);
      const text = await r.text();
      const get = (k) => {
        const m = text.match(new RegExp(k + ":\\s*(.*)"));
        return m ? m[1].replace(/['"]/g, "").trim() : "";
      };
      const title = get("title") || f.name;
      const date = get("date") || "";
      const cat = get("category") || "";
      const excerpt = get("excerpt") || "";
      const cover = get("cover") || "";
      html += `<article style="background:#fff;border-radius:12px;padding:16px;margin:12px 0;box-shadow:0 2px 10px rgba(0,0,0,0.08)"><div style="color:#d32f2f;font-size:13px">${cat} - ${date}</div><h2 style="margin:8px 0">${title}</h2>${cover ? `<img src="${cover}" style="width:100%;border-radius:10px">` : ""}<p>${excerpt}</p></article>`;
    }
    if (html) {
      const div = document.createElement("div");
      div.innerHTML = "<h2 style='text-align:center'>آخر الأخبار</h2>" + html;
      const main = document.querySelector("main") || document.body;
      main.prepend(div);
    }
  } catch (e) {}
}
loadPosts();
