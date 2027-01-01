"""Build docs/tour/onboarding.html from docs/tour/slides.json + screenshots.

The result is ONE self-contained HTML file: screenshots are embedded as
data: URIs, CSS and JS are inline, there are no external requests and no
side effects (no fetch, no storage, no forms). Run from the repo root:

    python scripts/build_tour.py
"""
import base64
import html
import json
import mimetypes
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SPEC = ROOT / "docs" / "tour" / "slides.json"
OUT = ROOT / "docs" / "tour" / "onboarding.html"

CSS = """
  :root{
    --bg:#0b0e1a; --bg2:#11152a; --card:#161b33; --line:#262e55;
    --text:#e8ecff; --muted:#9aa3c7; --accent:#7b6cff; --accent2:#29c4a9;
    --ok:#3ddc97; --radius:14px;
  }
  *{box-sizing:border-box}
  html,body{margin:0;padding:0}
  body{
    background:radial-gradient(1200px 600px at 80% -10%, #1b2350 0%, var(--bg) 55%);
    color:var(--text); font-family:'Segoe UI', system-ui, -apple-system, sans-serif; line-height:1.55;
    min-height:100vh; display:flex; flex-direction:column; align-items:center; padding:24px 16px 36px;
  }
  code{font-family:'Cascadia Code', Consolas, monospace}
  .shell{width:100%; max-width:940px; display:flex; flex-direction:column; gap:16px}
  .tourhead{text-align:center}
  .tourhead h1{margin:0 0 6px; font-size:26px}
  .tourhead h1 .a{color:var(--accent)}
  .tourhead p{margin:0; color:var(--muted); font-size:14px}
  .tourhead .kbd{color:var(--accent2); font-weight:600}
  .stage{background:rgba(11,14,26,.55); border:1px solid var(--line); border-radius:20px; padding:20px}
  .step{display:none}
  .step.active{display:block; animation:fade .18s ease}
  @keyframes fade{from{opacity:0; transform:translateY(4px)} to{opacity:1; transform:none}}
  .stephead{display:flex; gap:14px; align-items:flex-start; margin-bottom:14px}
  .bignum{
    flex:none; width:48px; height:48px; border-radius:14px; display:flex; align-items:center; justify-content:center;
    background:var(--accent); color:#fff; font-size:24px; font-weight:800;
    box-shadow:0 6px 18px rgba(123,108,255,.35);
  }
  .stephead h2{margin:2px 0 4px; font-size:20px}
  .instr{margin:0; color:var(--muted); font-size:14.5px; max-width:720px}
  .instr b{color:var(--text)}
  .instr code{background:var(--bg2); border:1px solid var(--line); border-radius:6px; padding:1px 6px; font-size:13px}

  .shotwrap{position:relative; border:1px solid var(--line); border-radius:12px; overflow:hidden; background:var(--bg2); line-height:0}
  .shotwrap img{display:block; width:100%; height:auto}
  .pin{
    position:absolute; transform:translate(-50%,-50%); width:30px; height:30px; border-radius:50%;
    background:var(--accent); color:#fff; display:flex; align-items:center; justify-content:center;
    font-size:15px; font-weight:800; line-height:1; border:2px solid #fff;
    box-shadow:0 2px 10px rgba(0,0,0,.55), 0 0 0 4px rgba(123,108,255,.35);
    z-index:2; pointer-events:auto;
  }
  .pin b{font-weight:800}
  .legend{list-style:none; margin:14px 0 0; padding:0; display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:8px 16px}
  .legend li{display:flex; gap:9px; align-items:flex-start; font-size:13.5px; color:var(--text)}
  .legend .ln{
    flex:none; width:22px; height:22px; border-radius:50%; background:var(--accent); color:#fff;
    display:inline-flex; align-items:center; justify-content:center; font-size:12px; font-weight:800; margin-top:1px;
  }
  .cap{margin:12px 0 0; font-size:11.5px; color:#6f78a3}

  .controls{display:flex; align-items:center; gap:14px; justify-content:space-between}
  .navbtn{
    background:var(--card); color:var(--text); border:1px solid var(--line); border-radius:12px;
    padding:11px 22px; font-size:14.5px; cursor:pointer; font-family:inherit;
  }
  .navbtn:hover{border-color:var(--accent)}
  .navbtn:disabled{opacity:.35; cursor:not-allowed; border-color:var(--line)}
  .navbtn.primary{background:var(--accent); border-color:var(--accent); font-weight:600}
  .dots{display:flex; gap:8px; align-items:center; flex-wrap:wrap; justify-content:center}
  .dot{width:10px; height:10px; border-radius:50%; border:1px solid var(--line); background:var(--bg2); cursor:pointer; padding:0}
  .dot.on{background:var(--accent); border-color:var(--accent)}
  .hint{text-align:center; color:#6f78a3; font-size:12px}
  .foot{text-align:center; color:#6f78a3; font-size:11.5px; max-width:680px; margin:0 auto}
  @media (max-width:640px){ .pin{width:24px;height:24px;font-size:12px} .bignum{width:40px;height:40px;font-size:20px} }
"""

JS = """
(function () {
  var steps = Array.prototype.slice.call(document.querySelectorAll('.step'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.dot'));
  var back = document.getElementById('back');
  var next = document.getElementById('next');
  var pos = document.getElementById('pos');
  var cur = 1;
  function show(n) {
    cur = Math.max(1, Math.min(steps.length, n));
    steps.forEach(function (el, i) { el.classList.toggle('active', i + 1 === cur); });
    dots.forEach(function (el, i) { el.classList.toggle('on', i + 1 === cur); });
    back.disabled = cur === 1;
    next.disabled = cur === steps.length;
    next.textContent = cur === steps.length ? 'Finish' : 'Next \\u2192';
    pos.textContent = String(cur);
    try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
  }
  back.addEventListener('click', function () { show(cur - 1); });
  next.addEventListener('click', function () { show(cur + 1); });
  dots.forEach(function (el) { el.addEventListener('click', function () { show(Number(el.getAttribute('data-go'))); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1); }
    else if (e.key === 'Home') { e.preventDefault(); show(1); }
    else if (e.key === 'End') { e.preventDefault(); show(steps.length); }
  });
  show(1);
})();
"""


def data_uri(path: Path) -> str:
    mime = mimetypes.guess_type(path.name)[0] or "image/png"
    return "data:%s;base64,%s" % (mime, base64.b64encode(path.read_bytes()).decode("ascii"))


def main() -> None:
    spec = json.loads(SPEC.read_text(encoding="utf-8"))
    slides = spec["slides"]
    capture_date = spec.get("capture_date", "")
    total_pins = sum(len(s.get("pins", [])) for s in slides)

    out = []
    out.append('<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">')
    out.append('<meta name="viewport" content="width=device-width, initial-scale=1">')
    out.append("<title>Constella / Stellar Commons \u2014 guided tour</title>")
    out.append("<style>" + CSS + "</style>\n</head>\n<body>\n<div class=\"shell\">\n")
    out.append(
        '<div class="tourhead">\n'
        '  <h1>\u2726 Constella / Stellar Commons \u2014 <span class="a">guided tour</span></h1>\n'
        '  <p>%d steps through the real app, using real screenshots. Use the '
        '<span class="kbd">\u2190</span> <span class="kbd">\u2192</span> arrow keys or the buttons below.</p>\n'
        "</div>\n" % len(slides)
    )
    out.append('<div class="stage" id="stage">\n')
    for i, s in enumerate(slides, 1):
        img = ROOT / s["image"]
        pins = s.get("pins", [])
        caption = s.get("caption") or (
            "Real screenshot of the running app \u2014 captured from the production build on %s. "
            "Transactions shown are real Stellar testnet transactions." % capture_date
        )
        cls = "step active" if i == 1 else "step"
        out.append('  <section class="%s" data-step="%d">\n' % (cls, i))
        out.append('    <div class="stephead">\n      <div class="bignum">%d</div>\n      <div>\n' % i)
        out.append("        <h2>%s</h2>\n" % html.escape(s["title"]))
        out.append('        <p class="instr">%s</p>\n      </div>\n    </div>\n' % s["instr"])
        out.append('    <div class="shotwrap">\n')
        out.append(
            '      <img src="%s" alt="%s \u2014 real screenshot of Constella / Stellar Commons" loading="lazy">\n'
            % (data_uri(img), html.escape(s["title"], quote=True))
        )
        for n, p in enumerate(pins, 1):
            out.append(
                '      <span class="pin" style="left:%.2f%%;top:%.2f%%" title="%s"><b>%d</b></span>\n'
                % (p["left"], p["top"], html.escape(p["text"], quote=True), n)
            )
        out.append("    </div>\n")
        if pins:
            out.append('    <ol class="legend">\n')
            for n, p in enumerate(pins, 1):
                out.append('      <li><span class="ln">%d</span>%s</li>\n' % (n, html.escape(p["text"])))
            out.append("    </ol>\n")
        out.append('    <p class="cap">%s</p>\n' % html.escape(caption))
        out.append("  </section>\n\n")
    out.append("</div>\n\n")
    out.append(
        '<div class="controls">\n'
        '  <button class="navbtn" id="back" type="button">\u2190 Back</button>\n'
        '  <div class="dots" id="dots">%s</div>\n'
        '  <button class="navbtn primary" id="next" type="button">Next \u2192</button>\n'
        "</div>\n\n"
        % "".join(
            '<button class="dot%s" data-go="%d" aria-label="Go to step %d"></button>'
            % (" on" if i == 1 else "", i, i)
            for i in range(1, len(slides) + 1)
        )
    )
    out.append(
        '<p class="hint">Step <span id="pos">1</span> of %d \u00b7 this tour is a static file: it does not save, post or change anything.</p>\n'
        % len(slides)
    )
    out.append(
        '<p class="foot">Constella / Stellar Commons \u2014 Learn Stellar by building. '
        "Live app: glorybuilds.github.io/stellar-playbook \u00b7 Source: github.com/glorybuilds/stellar-playbook</p>\n</div>\n\n"
    )
    out.append("<script>" + JS + "</script>\n</body>\n</html>\n")
    html_text = "".join(out)
    OUT.write_text(html_text, encoding="utf-8")
    print("Wrote %s (%d bytes, %d slides, %d callouts)" % (OUT.relative_to(ROOT), len(html_text.encode("utf-8")), len(slides), total_pins))


if __name__ == "__main__":
    main()
