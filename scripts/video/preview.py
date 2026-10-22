"""Create the standalone, accessible review page without editing the homepage."""
from pathlib import Path
import html, json

root=Path(__file__).resolve().parents[2]
story=json.loads(Path(__file__).with_name('story.json').read_text(encoding='utf8'))
t=0;chapters=[];transcript=[]
for scene in story:
    title=scene['title'].replace('\n',' ')
    chapters.append(f'<button type="button" data-time="{t}"><span>{t//60:02}:{t%60:02}</span> {html.escape(title)}</button>')
    transcript.append(f'<p><strong>{t//60:02}:{t%60:02} · {html.escape(title)}</strong><br>{html.escape(scene["narration"].replace("Vee Campus","v campus"))}</p>')
    t+=scene['duration']
page='''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Platform explainer preview | v campus</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#06182f;color:#edf5ff;font-family:Segoe UI,Arial,sans-serif}a{color:#94c5ff}header{max-width:1320px;margin:auto;padding:25px 32px;display:flex;align-items:center;justify-content:space-between;gap:20px}header img{width:145px;height:auto;border-radius:9px}header a{font-size:14px;text-decoration:none}main{max-width:1320px;margin:0 auto;padding:12px 32px 65px}.intro{display:flex;align-items:flex-end;justify-content:space-between;gap:25px;margin:5px 0 24px}.eyebrow{font-size:11px;letter-spacing:2px;color:#83b7ec}h1{font-weight:600;letter-spacing:-1.5px;font-size:clamp(30px,4vw,48px);line-height:1.13;margin:12px 0}p{line-height:1.7;color:#b8cce1;font-size:15px}.intro p{margin:0}.download{display:inline-flex;white-space:nowrap;padding:12px 18px;border:1px solid #365a7d;border-radius:99px;color:white;text-decoration:none;font-size:14px}video{display:block;width:100%;aspect-ratio:16/9;background:#031123;border-radius:16px;border:1px solid #294866;box-shadow:0 15px 50px #0003}.meta{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;font-size:13px;color:#a2bbd4;margin:17px 0 24px}.chapters{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.chapters button{display:flex;align-items:center;gap:10px;min-height:48px;border:1px solid #284765;background:#0b2440;color:#dceafa;border-radius:9px;padding:11px;text-align:left;font:inherit;font-size:12px;cursor:pointer}.chapters span{color:#83b7ec;font-size:11px}.chapters button:hover,.chapters button[aria-current=true]{background:#12395f;border-color:#3f91e9}.chapters button:focus-visible,a:focus-visible,summary:focus-visible,video:focus-visible{outline:3px solid #75b9ff;outline-offset:4px}details{margin-top:28px;border-top:1px solid #294663;padding-top:21px}summary{cursor:pointer;font-size:15px}details p{font-size:14px;max-width:900px}details strong{color:#ecf5ff}.note{font-size:12px;margin:24px 0 0;color:#96aec7}.current{font-size:13px;margin:15px 0 0;color:#b9d8f8}h2{font-size:17px;font-weight:600;margin:25px 0 14px}@media(max-width:700px){main{padding:5px 16px 40px}header{padding:20px 16px}.intro{display:block}.intro .download{margin-top:18px}.chapters{grid-template-columns:repeat(2,minmax(0,1fr))}.meta{font-size:11px;gap:10px}header img{width:120px}.intro p{font-size:13px}video{border-radius:10px}.chapters button{font-size:11px;padding:9px;gap:7px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto}}
</style></head><body>
<header><img src="/vcampus-logo.jpg" alt="v campus — Campus to Corporate AI"><a href="/?journey=animation#career-journey">View the existing animation →</a></header>
<main><div class="intro"><div><div class="eyebrow">PLATFORM STORY / VIDEO PREVIEW</div><h1>Preparation becomes progress.</h1><p>Students, institutions and recruiters. All eight modules, explained in one minute.</p></div><div style="display:flex;gap:10px;flex-wrap:wrap"><button class="download" id="toggle-play" type="button" aria-controls="film" style="font:inherit;font-size:14px;background:#086ffa;cursor:pointer">Play film ▶</button><a class="download" href="/media/vcampus-explainer-60s.mp4" download>Download the MP4 ↓</a></div></div>
<video id="film" controls playsinline preload="metadata" poster="/media/vcampus-explainer-poster.jpg" aria-label="v campus platform explainer, 60 seconds, with English narration and on-screen text"><source src="/media/vcampus-explainer-60s.mp4" type="video/mp4"><track kind="captions" src="/media/vcampus-explainer-60s.vtt" srclang="en" label="English">Your browser does not support video. <a href="/media/vcampus-explainer-60s.mp4">Download the video.</a></video>
<div class="meta"><span>60 seconds · 1080p · English narration · On-screen text</span><a href="/media/vcampus-explainer-transcript.txt" download>Download the transcript</a></div>
<h2>Jump to a chapter</h2><div class="chapters" aria-label="Video chapters">CHAPTERS</div><p class="current" id="chapter-status" aria-live="polite">Ready to play · From potential to possibility</p>
<details><summary>Read the complete narration</summary>TRANSCRIPT</details><p class="note">A locally produced motion-graphics concept with synthetic English narration. Product screens and sample metrics are illustrative. The existing homepage scroll animation is preserved. AI supports preparation; people make hiring decisions.</p></main>
<script>
const film=document.getElementById('film');const buttons=[...document.querySelectorAll('[data-time]')];const status=document.getElementById('chapter-status');const toggle=document.getElementById('toggle-play');let current=-1;
toggle.addEventListener('click',()=>{if(film.paused){film.play().catch(()=>status.textContent='Use the video controls to start playback.')}else{film.pause()}});
film.addEventListener('play',()=>toggle.textContent='Pause film Ⅱ');film.addEventListener('pause',()=>toggle.textContent=film.ended?'Replay film ↻':'Play film ▶');
buttons.forEach(button=>button.addEventListener('click',()=>{film.currentTime=Number(button.dataset.time);film.focus();updateChapter()}));
function updateChapter(){let i=buttons.findLastIndex(button=>film.currentTime>=Number(button.dataset.time));if(i===current)return;current=i;buttons.forEach((b,j)=>b.setAttribute('aria-current',String(j===i)));if(i>=0)status.textContent='Current chapter · '+buttons[i].textContent.slice(5).trim()}
film.addEventListener('timeupdate',updateChapter);film.addEventListener('loadedmetadata',updateChapter);
</script></body></html>'''
page=page.replace('CHAPTERS',''.join(chapters)).replace('TRANSCRIPT',''.join(transcript))
(root/'public/video-preview.html').write_text(page,encoding='utf8')
print('Created public/video-preview.html')
