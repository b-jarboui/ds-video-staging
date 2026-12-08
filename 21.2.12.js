const ID = "21.2.12", T = "Should You Deploy the New Model? A/B Decisions Explained | AI Basics", D = "When should you switch to a new AI model? Write the rule before testing, compare on the same cards, and switch only if the confidence interval clears zero.\n\nIn this lesson:\n0:00 Switch from A to B?\n0:31 Deploying\n1:30 A tug of war\n1:52 Paired comparison\n2:28 Interval and standard error\n3:17 Does it clear zero?\n3:59 More cards, narrower interval\n\nLesson 21.2.12 of a free, complete data science course for beginners, no maths background needed: statistics, probability, machine learning, deep learning and large language models, one small step at a time, with clear animations and everyday examples.\nNext lesson: 21.3.1\n\nInteractive version with a 'Try it' simulation for every lesson: https://b-jarboui.github.io/data-science-course/\n\n#LLM #LLMEvaluation #DataScience", PL = 'Chapter 21.2 ', TAGS = ["model deployment", "confidence interval", "standard error", "paired comparison", "a/b testing", "llm evaluation", "ai evaluation", "llm for beginners"];
const sleep = ms => new Promise(r => setTimeout(r, ms)); const log = [];
const base = 'https://b-jarboui.github.io/ds-video-staging/';
const man = await (await fetch(base + ID + '.json', { cache: 'no-store' })).json();
const blobs = []; for (const p of man.parts) { const r = await fetch(base + p, { cache: 'no-store' }); if (!r.ok) throw new Error('part ' + p + ' ' + r.status); blobs.push(await r.blob()); }
const file = new File(blobs, ID + '.mp4', { type: 'video/mp4' }); if (file.size !== man.size) throw new Error('size mismatch');
const input = document.querySelector('input[type="file"]'); if (!input) throw new Error('open the upload dialog first');
const dt = new DataTransfer(); dt.items.add(file); input.files = dt.files; input.dispatchEvent(new Event('change', { bubbles: true }));
for (let i = 0; i < 60 && !document.querySelector('ytcp-uploads-dialog #textbox'); i++) await sleep(500);
await sleep(3000);
const boxes = [...document.querySelectorAll('ytcp-uploads-dialog #textbox')];
const setBox = (el, txt) => { el.focus(); document.execCommand('selectAll', false, null); document.execCommand('insertText', false, txt); };
setBox(boxes[0], T); await sleep(400); setBox(boxes[1], D); await sleep(400);
document.querySelector('ytcp-video-metadata-playlists ytcp-dropdown-trigger, ytcp-video-metadata-playlists [role="button"]')?.click(); await sleep(1500);
const cb = [...document.querySelectorAll('tp-yt-paper-dialog [role="checkbox"], tp-yt-paper-dialog ytcp-checkbox-lit')].find(e => ((e.closest('label, li, ytcp-ve')||e.parentElement).innerText + ' ').includes(PL));
log.push('playlist:' + !!cb); if (cb && cb.getAttribute('aria-checked') !== 'true') cb.click(); await sleep(500);
[...document.querySelectorAll('tp-yt-paper-dialog ytcp-button, tp-yt-paper-dialog button')].find(b => /^(OK|Done|Terminé)$/i.test(b.innerText.trim()) && b.offsetParent)?.click(); await sleep(800);
document.querySelector('tp-yt-paper-radio-button[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]')?.click(); await sleep(500);
document.querySelector('ytcp-uploads-dialog #toggle-button')?.click(); await sleep(1500);
const ti = document.querySelector('#tags-container input');
if (ti && TAGS.length) { ti.focus(); ti.value = TAGS.join(', ') + ','; ti.dispatchEvent(new Event('input', { bubbles: true })); await sleep(300); ti.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, bubbles: true })); await sleep(800); }
log.push('tags:' + !!ti);
for (let k = 0; k < 3; k++) { document.querySelector('#next-button')?.click(); await sleep(2000); }
document.querySelector('tp-yt-paper-radio-button[name="PUBLIC"]')?.click(); await sleep(1000);
const link = (document.body.innerText.match(/https:\/\/youtu\.be\/\S+/)||[''])[0];
for (let i = 0; i < 300 && /Importation|Uploading/.test(document.querySelector('ytcp-video-upload-progress')?.innerText || ''); i++) await sleep(2000);
document.querySelector('#done-button')?.click(); await sleep(5000);
[...document.querySelectorAll('tp-yt-paper-dialog ytcp-button, tp-yt-paper-dialog button')].find(b => /^(Fermer|Close)$/i.test(b.innerText.trim()) && b.offsetParent)?.click();
return (cb ? 'OK ' : 'CHECK ') + ID + ' ' + link + ' | ' + log.join(' ')