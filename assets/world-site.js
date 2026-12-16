/* The remaining sections can be inserted into .track in the listed order. Navigation only enables completed sections. */
const order=[
 {id:'home',name:'HOME'},{id:'about',name:'ABOUT ME'},{id:'characters',name:'CHARACTERS'},
 {id:'dream',name:'MY DREAM'},{id:'dream-bluefairy',name:'MY DREAM · BLUEFAIRY'},{id:'lovers',name:'LOVERS'},{id:'plots',name:'MY PLOTS'},
 {id:'consideration',name:'CONSIDERATION LIST'},{id:'epilogue',name:'EPILOGUE'}
];
const byId=id=>document.getElementById(id);
const pages=[...document.querySelectorAll('.track > .page')];
const available=pages.map(p=>p.dataset.page);
const dialog=byId('menu'),menuOpen=byId('menuOpen'),menuClose=byId('menuClose');
let current=0;
order.forEach((item,i)=>{
 const mark=document.createElement('span');byId('progress').append(mark);
 const li=document.createElement('li'),button=document.createElement('button');
 button.type='button';button.className='menu-link';button.dataset.target=item.id;
 const number=document.createElement('span');number.textContent=String(i+1).padStart(2,'0');
 const label=document.createElement('strong');label.textContent=item.name;
 button.append(number,label);button.disabled=!available.includes(item.id);
 if(button.disabled)button.title='제작 예정';
 button.addEventListener('click',()=>{goTo(available.indexOf(item.id));dialog.close()});
 li.append(button);byId('menuList').append(li);
});
function goTo(index,changeHistory=true){
 if(!Number.isInteger(index)||index<0||index>=pages.length)return;
 current=index;const id=available[current],i=order.findIndex(x=>x.id===id);
 byId('track').style.transform='translateX(-'+current*100+'%)';
 pages.forEach((page,n)=>{const active=n===current;page.inert=!active;page.setAttribute('aria-hidden',String(!active));if(active){page.scrollTop=0;const scroller=page.querySelector("[data-page-scroll]");if(scroller)scroller.scrollTop=0}});
 byId('pageNo').textContent=String(i+1).padStart(2,'0');
 byId('pageName').textContent=order[i].name;
 [...byId('progress').children].forEach((el,n)=>el.classList.toggle('current',n===i));
 [...byId('menuList').querySelectorAll('button')].forEach(el=>{if(el.dataset.target===id){el.setAttribute('aria-current','page')}else{el.removeAttribute('aria-current')}});
 byId('prev').disabled=current===0;
 byId('next').disabled=current===pages.length-1;
 byId('next').setAttribute('aria-label',byId('next').disabled?(id==='epilogue'?'마지막 페이지':'다음 페이지 (제작 예정)'):'다음 페이지');
 byId('next').title=byId('next').disabled?(id==='epilogue'?'마지막 페이지입니다.':'다음 페이지는 제작 예정입니다.'):'다음 페이지';
 if(changeHistory&&location.hash!=='#'+id)history.replaceState(null,'','#'+id);
}
byId('prev').addEventListener('click',()=>goTo(current-1));
byId('next').addEventListener('click',()=>goTo(current+1));
menuOpen.addEventListener('click',()=>{dialog.showModal();menuOpen.setAttribute('aria-expanded','true');menuClose.focus()});
menuClose.addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{menuOpen.setAttribute('aria-expanded','false');menuOpen.focus()});
document.addEventListener('keydown',e=>{
 if(dialog.open||byId('promptDialog')?.open||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))return;
 if(e.key==='ArrowLeft'&&current>0){e.preventDefault();goTo(current-1)}
 if(e.key==='ArrowRight'&&current<pages.length-1){e.preventDefault();goTo(current+1)}
});
let start=null;
byId('viewport').addEventListener('touchstart',e=>{if(e.touches.length===1)start=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});
byId('viewport').addEventListener('touchend',e=>{
 if(!start)return;const dx=e.changedTouches[0].clientX-start[0],dy=e.changedTouches[0].clientY-start[1];start=null;
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.35)goTo(current+(dx<0?1:-1));
},{passive:true});
byId('viewport').addEventListener('touchcancel',()=>{start=null},{passive:true});
goTo(Math.max(0,available.indexOf(location.hash.slice(1))),false);
window.addEventListener('hashchange',()=>goTo(Math.max(0,available.indexOf(location.hash.slice(1))),false));

/* Character prompts can be migrated to Pages CMS without changing card or sheet behavior. */
const characters=JSON.parse(byId('characterData').textContent);
const promptDialog=byId('promptDialog'),promptTabs=byId('promptTabs'),promptContent=byId('promptContent'),promptValue=byId('promptValue'),promptStatus=byId('promptStatus');
const promptKinds=[['appearance','외형'],['clothing','의상'],['negative','네거티브']];
let activeCharacter=null,activePrompt=null,triggerCard=null,copyToken=0;
function typesFor(character){return promptKinds.filter(([key])=>typeof character[key]==='string'&&character[key].length>0)}
function setPrompt(key,focusTab=false){
 if(!activeCharacter||!typesFor(activeCharacter).some(([type])=>type===key))return;
 activePrompt=key;
 promptValue.textContent=activeCharacter[key];
 promptContent.scrollTop=0;
 promptStatus.textContent='';copyToken++;
 for(const tab of promptTabs.querySelectorAll('button')){
  const active=tab.dataset.key===key;
  tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;
  if(active){promptContent.setAttribute('aria-labelledby',tab.id);if(focusTab)tab.focus()}
 }
}
function openPrompt(id,card){
 if(!characters[id])return;
 activeCharacter=characters[id];triggerCard=card;
 byId('promptTitle').textContent=activeCharacter.name;
 byId('promptRole').textContent=activeCharacter.role||'';
 byId('promptRole').hidden=!activeCharacter.role;
 promptTabs.replaceChildren();
 const types=typesFor(activeCharacter);
 for(const [key,label] of types){
  const tab=document.createElement('button');
  tab.type='button';tab.className='prompt-tab';tab.dataset.key=key;
  tab.id='prompt-tab-'+key;tab.textContent=label;tab.setAttribute('role','tab');tab.setAttribute('aria-controls','promptContent');
  tab.addEventListener('click',()=>setPrompt(key));
  tab.addEventListener('keydown',e=>{
   const index=types.findIndex(([k])=>k===key);let next;
   if(e.key==='ArrowRight')next=(index+1)%types.length;
   else if(e.key==='ArrowLeft')next=(index+types.length-1)%types.length;
   else if(e.key==='Home')next=0;
   else if(e.key==='End')next=types.length-1;
   else return;
   e.preventDefault();setPrompt(types[next][0],true);
  });
  promptTabs.append(tab);
 }
 setPrompt(types[0][0]);promptDialog.showModal();
 promptTabs.querySelector('button[aria-selected="true"]')?.focus();
}
function closePrompt(){promptDialog.close()}
for(const card of document.querySelectorAll('[data-character]'))card.addEventListener('click',()=>openPrompt(card.dataset.character,card));
byId('promptClose').addEventListener('click',closePrompt);
promptDialog.addEventListener('close',()=>{copyToken++;promptStatus.textContent='';if(triggerCard)triggerCard.focus();activeCharacter=null});
promptDialog.addEventListener('click',e=>{
 if(e.target!==promptDialog)return;
 const r=promptDialog.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePrompt();
});
async function copyText(value,all=false){
 const token=++copyToken;let copied=false;
 try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(value);copied=true}}catch(error){}
 if(!copied){
  const field=document.createElement('textarea');field.value=value;field.setAttribute('readonly','');
  field.style.cssText='position:absolute;left:1px;top:1px;opacity:0;pointer-events:none';
  promptDialog.append(field);field.focus();field.select();field.setSelectionRange(0,value.length);
  try{copied=document.execCommand('copy')}catch(error){}
  field.remove();
 }
 if(token!==copyToken||!promptDialog.open)return;
 if(copied){promptStatus.textContent=all?'전체 프롬프트를 복사했습니다.':'선택한 프롬프트를 복사했습니다.';return}
 promptStatus.textContent='자동 복사에 실패했습니다. 프롬프트를 직접 선택해 복사해 주세요.';
 if(!all){const range=document.createRange();range.selectNodeContents(promptValue);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range)}
}
byId('promptCopy').addEventListener('click',()=>{if(activeCharacter&&activePrompt)copyText(activeCharacter[activePrompt])});
byId('promptCopyAll').addEventListener('click',()=>{if(activeCharacter)copyText(typesFor(activeCharacter).map(([key,label])=>label+'\n'+activeCharacter[key]).join('\n\n'),true)});


/* Date count: day one is the start date, independent of the visitor's time zone. */
const dreamDayMs=86400000;
const dreamTimeZone='Asia/Seoul';
const dreamDateFormatter=new Intl.DateTimeFormat('en-CA',{timeZone:dreamTimeZone,year:'numeric',month:'2-digit',day:'2-digit'});
function dreamDayCount(now,start){
 const parts=Object.fromEntries(dreamDateFormatter.formatToParts(now).map(p=>[p.type,p.value]));
 const [y,m,d]=start.split('-').map(Number);
 const difference=Math.round((Date.UTC(+parts.year,+parts.month-1,+parts.day)-Date.UTC(y,m-1,d))/dreamDayMs);
 return difference<0?'D'+difference:'D+'+(difference+1);
}
let dreamMidnightTimer;
function refreshDreamDays(){
 const now=new Date();
 for(const page of document.querySelectorAll('.dream-page')){
  const counter=page.querySelector('.dream-days'),start=page.querySelector('.dream-start')?.getAttribute('datetime');
  if(!counter||!start)continue;
  const value=dreamDayCount(now,start);
  if(counter.textContent!==value)counter.textContent=value;
 }
 clearTimeout(dreamMidnightTimer);
 const kstNow=Date.now()+9*3600000;
 dreamMidnightTimer=setTimeout(refreshDreamDays,dreamDayMs-(kstNow%dreamDayMs)+80);
}
byId('backHome').addEventListener('click',()=>{goTo(available.indexOf('home'));byId('menuOpen').focus()});
refreshDreamDays();
window.addEventListener('focus',refreshDreamDays);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refreshDreamDays()});

