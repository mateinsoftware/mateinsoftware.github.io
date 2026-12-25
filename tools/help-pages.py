"""Writes help/*.html heads and the sitemap entries from js/help-data.js. Run it after adding or renaming an article, then tools/prerender.js."""
import json, re, subprocess, html, datetime, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
B = "https://mateinsoftware.github.io/"
arts = json.loads(subprocess.check_output(["node", "-e", 'global.window={};require("./js/help-data.js");const H=window.HELP;console.log(JSON.stringify([{id:"index",t:H.ui.title,d:H.ui.lead},...H.articles.map(a=>({id:a.id,t:a.t,d:a.d}))]))']))
base = open("products/lab.html").read()
sm = re.sub(r"  <url><loc>" + re.escape(B) + r"help/.*?</url>\n", "", open("sitemap.xml").read(), flags=re.S)
day = datetime.date.today().isoformat(); add = ""
for a in arts:
    u = f"{B}help/" + ("" if a["id"] == "index" else a["id"] + ".html")
    t, d = html.escape(a["t"][0]) + " | Matein", html.escape(a["d"][0])
    s = base.replace(B + "products/lab.html", u)
    s = re.sub(r"<title>.*?</title>", f"<title>{t}</title>", s)
    for k in ('name="description"', 'property="og:description"', 'name="twitter:description"'): s = re.sub(rf"<meta {k} content=\"[^\"]*\">", lambda m: f'<meta {k} content="{d}">', s)
    for k in ('property="og:title"', 'name="twitter:title"', 'property="og:image:alt"'): s = re.sub(rf"<meta {k} content=\"[^\"]*\">", lambda m: f'<meta {k} content="{t}">', s)
    s = s.replace("img/share/lab.jpg?v=2", "img/share/home.jpg?v=3")
    s = re.sub(r'<script type="application/ld\+json">.*?</script>\n', "", s, flags=re.S)
    s = re.sub(r"<body[^>]*>", f'<body data-root="../" data-page="help"' + ("" if a["id"] == "index" else f' data-article="{a["id"]}"') + ">", s)
    f = f"help/{a['id']}.html"
    old = re.search(r"<main>.*?</main>", open(f).read(), re.S) if os.path.exists(f) else None
    s = re.sub(r"<main>.*?</main>", lambda m: old.group(0) if old else "<main></main>", s, flags=re.S)
    s = re.sub(r'<script src="\.\./js/product\.js(\?v=\d+)"></script>\n<script src="\.\./js/motion\.js\?v=\d+"></script>', r'<script src="../js/help-data.js\1"></script>\n<script src="../js/help.js\1"></script>', s)
    open(f, "w").write(s)
    alt = "".join(f'    <xhtml:link rel="alternate" hreflang="{l}" href="{u}{q}"/>\n' for l, q in (("ar", ""), ("en", "?lang=en"), ("he", "?lang=he"), ("x-default", "")))
    for q in ("", "?lang=en", "?lang=he"): add += f"  <url><loc>{u}{q}</loc><lastmod>{day}</lastmod>\n{alt}  </url>\n"
open("sitemap.xml", "w").write(sm.replace("</urlset>", add + "</urlset>"))
