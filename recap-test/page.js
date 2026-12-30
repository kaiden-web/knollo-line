// 고객 한 명의 페이지. 주소 끝 #열쇠로 그 사람 파일 하나만 찾아서 풀어 보여준다.
// 열쇠는 # 뒤에 있어 서버나 다른 사이트로 넘어가지 않는다. 호칭도 저장하거나 보내지 않는다.
{
const $=i=>document.getElementById(i),ph=$('ph'),enc=new TextEncoder,sha=s=>crypto.subtle.digest('SHA-256',enc.encode(s));
const wait=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);
const bad=k=>Object.assign(new Error(k),{k});
// iOS 15 이하에는 둥근 네모 그리기가 없음
const R=CanvasRenderingContext2D.prototype;R.roundRect||(R.roundRect=function(x,y,w,h,r){r=Math.min(+r||0,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()});
const f=document.createElement('link');f.rel='stylesheet';f.href='https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';const font=new Promise(r=>f.onload=f.onerror=r);document.head.append(f);
async function mine(){
const t=location.hash.match(/^#([\w-]{16})/)?.[1];if(!t)throw bad('cut');if(!crypto.subtle)throw bad('none');
const n=[...new Uint8Array(await sha('recap26:name:'+t))].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,32);
const stop=new AbortController,tm=setTimeout(()=>stop.abort(),15000);let b;
try{const r=await fetch(`r/${n.slice(0,2)}/${n.slice(2)}.bin`,{signal:stop.signal,credentials:'omit'});if(r.status===404)throw bad('none');if(!r.ok)throw bad('net');b=await r.arrayBuffer()}catch(e){throw e.k?e:bad('net')}finally{clearTimeout(tm)}
try{const k=await crypto.subtle.importKey('raw',await sha('recap26:key:'+t),'AES-GCM',false,['decrypt']);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12))))}catch{throw bad('none')}}
const MSG={cut:['리포트 주소가<br>끝까지 열리지 않았어요','문자로 받은 링크를 다시 한 번 눌러주세요.'],none:['이 주소의 리포트를<br>찾지 못했어요','문자로 받은 링크를 그대로 다시 눌러주세요.'],net:['리포트를<br>불러오지 못했어요','인터넷 연결을 확인하고 다시 시도해 주세요.']};
function oops(k){const[t,s]=MSG[k];document.querySelector('meta[name=theme-color]').content='#ffc800';document.documentElement.style.background=innerWidth>640?'':'#ffc800';ph.innerHTML=`<section class="oops" role="alert"><img class="lg" src="img/knollo.png" alt="놀로"><h1>${t}</h1><p>${s}</p><div><img class="dg" src="st/d_sad.webp" alt=""></div>${k==='net'?'<button class="bt" type="button">다시 시도하기</button>':'<a class="bt" href="https://www.knollo.store/">놀로 스토어로 가기</a>'}</section>`;const b=ph.querySelector('button');if(b)b.onclick=()=>location.reload()}
let story;
async function start(){try{const p=await mine();
// 봉투와 글꼴이 준비된 뒤에 시작. 느리면 기다리지 않음
await wait(Promise.all([pic('d_bee'),font.then(()=>document.fonts?.load('900 100px "Pretendard Variable"','2026'))]).catch(()=>{}),2500);
story=Story(ph,p,{on:(i,n,g)=>{$('pv').disabled=!i;$('nx').disabled=i===n-1;const c=i?g:'#78b2ed';document.querySelector('meta[name=theme-color]').content=c;if(innerWidth<=640)document.documentElement.style.background=c}});$('pv').hidden=$('nx').hidden=false}
catch(e){if(!e.k)console.error(e);oops(e.k||'net')}}
$('pv').onclick=()=>story?.prev();$('nx').onclick=()=>story?.next();
addEventListener('keydown',e=>{if(!story||e.target.tagName==='INPUT'||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='ArrowRight'||e.key===' '&&!/^(BUTTON|A)$/.test(e.target.tagName)){e.preventDefault();story.next()}if(e.key==='ArrowLeft')story.prev()});
// 스토어로 갈 때 어느 문자에서 왔는지만 붙임(문구 번호 1~6). 열쇠는 붙이지 않음
const m=(new URLSearchParams(location.search).get('m')||'').match(/^[1-6]$/)?.[0];
ph.addEventListener('click',e=>{const a=e.target.closest('a[href^="https://www.knollo.store/"]');if(!a)return;const u=new URL(a.href);for(const[k,v]of Object.entries({utm_source:'recap26',utm_medium:'sms',utm_campaign:'recap26',...(m&&{utm_content:'recap26_'+m})}))u.searchParams.set(k,v);a.href=u},true);
const z=()=>document.documentElement.style.setProperty('--z',(innerHeight-12)/800);z();addEventListener('resize',z);
addEventListener('hashchange',()=>location.reload());
start()}
