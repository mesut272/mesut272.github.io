import {studioDestination,studioText} from './studio-content.mjs';
const embedded=new URLSearchParams(location.search).has('embedded'),audio=document.querySelector('audio'),sound=document.querySelector('.sound');let language='en';
if(embedded)document.body.classList.add('embedded');
function setLanguage(code){language=code==='zh'?'zh':'en';document.documentElement.lang=language==='zh'?'zh-CN':'en';document.querySelectorAll('[data-text]').forEach(el=>el.textContent=studioText[language][el.dataset.text]);document.querySelectorAll('[data-item]').forEach(el=>el.setAttribute('aria-label',studioText[language][el.dataset.item]));sync()}
function sync(){const t=studioText[language];sound.classList.toggle('playing',!audio.paused);document.querySelector('#soundState').textContent=audio.paused?t.play:t.pause;sound.setAttribute('aria-label',(audio.paused?t.play:t.pause)+' '+t.piece);const title=sound.querySelector('span:nth-child(2)');title.firstChild.textContent=t.piece;title.querySelector('small').firstChild.textContent=t.played+' · '}
sound.addEventListener('click',()=>{if(audio.paused)audio.play().catch(()=>{});else audio.pause()});audio.addEventListener('play',sync);audio.addEventListener('pause',sync);
document.querySelectorAll('[data-item]').forEach(button=>button.addEventListener('click',()=>{const item=button.dataset.item,section=studioDestination(item);if(!section)return;if(embedded)parent.postMessage({type:'studio-navigate',item,section},location.origin);else location.href='../life-preview/#'+section}));
window.addEventListener('message',event=>{if(event.origin!==location.origin||event.source!==parent)return;if(event.data?.type==='studio-language')setLanguage(event.data.language)});
try{setLanguage(localStorage.getItem('lexin-language')||'en')}catch{setLanguage('en')}
if(embedded)parent.postMessage({type:'studio-ready'},location.origin);
