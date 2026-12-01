# -*- coding: utf-8 -*-
"""
ZEROPLUS 確認用サイト（GitHub Pages）ビルド  2026-12-01
エコリース版と同じ方式：サイトのHTML一式を review/ にコピーし、
確認用にだけ「noindex」と「修正指示モード(review.js)」を差し込みます。
本番用のHTMLファイルは一切書き換えません。

使い方（PowerShell）:
  cd C:\\Users\\kenji\\2_claude\\Projects\\ZEROPLUS
  python tools\\build-github-preview.py  <サイトのフォルダ>  <GitHubリポジトリのフォルダ>
例:
  python tools\\build-github-preview.py  .\\site  C:\\Users\\kenji\\github\\zeroplus-kousiki
→ <リポジトリ>\\review\\ が作られる。GitHub Desktop で Commit → Push。
→ 確認用URL: https://kenji1684-zp.github.io/<リポジトリ名>/review/?review
"""
import re
import shutil
import sys
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
REVIEW_JS = HERE / "review.js" if (HERE / "review.js").exists() else HERE.parent / "js" / "review.js"
SKIP = {".git", ".github", "review", "tools", "node_modules", "__pycache__"}


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    site = Path(sys.argv[1]).resolve()
    repo = Path(sys.argv[2]).resolve()
    if not (site / "index.html").exists():
        sys.exit(f"index.html が見つかりません: {site}")
    out = repo / "review"
    if out.exists():
        shutil.rmtree(out)
    shutil.copytree(site, out, ignore=lambda d, names: [n for n in names if n in SKIP])

    (out / "js").mkdir(exist_ok=True)
    shutil.copy2(REVIEW_JS, out / "js" / "review.js")
    ver = time.strftime("%Y%m%d%H%M")

    n = 0
    for html in out.rglob("*.html"):
        s = html.read_text(encoding="utf-8")
        depth = len(html.relative_to(out).parts) - 1
        prefix = "../" * depth
        if 'name="robots"' not in s:
            s = re.sub(r"(<head[^>]*>)", r'\1\n<meta name="robots" content="noindex, nofollow">', s, count=1, flags=re.I)
        if "review.js" not in s:
            tag = f'<script src="{prefix}js/review.js?v={ver}" defer></script>\n'
            s = re.sub(r"(</body>)", tag + r"\1", s, count=1, flags=re.I) if re.search(r"</body>", s, re.I) else s + tag
        html.write_text(s, encoding="utf-8")
        n += 1

    # 確認用サイト全体を検索エンジンに載せない
    robots = repo / "robots.txt"
    if not robots.exists():
        robots.write_text("User-agent: *\nDisallow: /review/\n", encoding="utf-8")

    print(f"OK: {n} ページに修正指示モードを追加しました → {out}")


if __name__ == "__main__":
    main()
