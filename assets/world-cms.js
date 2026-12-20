/* Content bridge for Pages CMS — JSON text is rendered as text, never HTML. */
(() => {
 'use strict';
 const Q=(scope,query)=>scope.querySelector(query);
 const page=id=>document.querySelector('.track > .page[data-page="'+id+'"]');
 const str=v=>v==null?'':String(v);
 const arr=v=>Array.isArray(v)?v:[];
 const el=(tag,cls,value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value!=null)n.textContent=str(value);return n};
 const text=(scope,selector,value)=>{const n=Q(scope,selector);if(n&&value!=null)n.textContent=str(value)};
 function webUrl(value){
  const v=str(value).trim();if(!v)return '';
  try{const u=new URL(v,document.baseURI);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}
 }
 function mediaUrl(value){
  const v=str(value).trim();if(!v)return '';
  // Pages CMS stores /uploads/...; strip the leading slash so project subdomains
  // and custom domains both use the existing site root.
  if(/^\/?uploads\//.test(v))return './'+v.replace(/^\//,'');
  if(/^\.\/uploads\//.test(v))return v;
  return webUrl(v);
 }
 function setImage(node,path,alt){
  if(!node)return;
  const url=mediaUrl(path);if(url)node.setAttribute('src',url);
  if(alt!=null)node.setAttribute('alt',str(alt));
 }
 function image(cls,obj){const n=el('img',cls);n.decoding='async';n.alt=str(obj.alt);setImage(n,obj.image,obj.alt);return n}
 function externalLink(cls,url,label){
  const a=el('a',cls,label);const href=webUrl(url);
  if(href){a.href=href;a.target='_blank';a.rel='noopener noreferrer'}else{a.setAttribute('aria-disabled','true');a.tabIndex=-1}
  return a;
 }
 function menuName(id,title){
  if(!str(title).trim())return;
  const item=order.find(x=>x.id===id);if(item)item.name=str(title);
  const label=Q(document,'#menuList [data-target="'+id+'"] strong');if(label)label.textContent=str(title);
  if(available[current]===id)byId('pageName').textContent=str(title);
 }
 function header(id,data){
  const p=page(id);text(p,'.detail-heading h2',data.page_title);
  const heading=Q(p,'.detail-heading');const sub=Q(heading,'.dream-subtitle')||Q(heading,'p');
  if(data.page_subtitle!=null){if(sub){sub.textContent=str(data.page_subtitle);sub.hidden=!str(data.page_subtitle).trim()}else if(str(data.page_subtitle).trim())heading.append(el('p','',data.page_subtitle))}
  menuName(id,data.page_title);
  return p;
 }
 function renderHome(d){
  const p=page('home');
  document.title=str(d.site_name)||document.title;text(document,'#menuTitle',d.site_name);
  if(d.site_name)Q(document,'main.book').setAttribute('aria-label',d.site_name);
  setImage(Q(p,'.cover-image'),d.cover_image,d.cover_alt);setImage(Q(p,'.jewel'),d.gem_image,'');
  text(p,'h1 span:first-child',d.title_first);text(p,'h1 span:last-child',d.title_second);text(p,'.greeting',d.greeting);
 }
 function renderAbout(d){
  const p=header('about',d);
  setImage(Q(p,'.profile-photo'),d.profile_image,d.profile_alt);setImage(Q(p,'.profile-garnet'),d.gem_image,'');
  text(p,'.profile-identity h3',d.name);text(p,'.profile-identity p',d.tagline);
  const sections=p.querySelectorAll('.about-section');
  text(sections[0],'h3',d.personal_heading);text(p,'#about-personal-record',d.personal_record);
  text(sections[1],'h3',d.tendencies_heading);text(p,'#about-my-tendencies',d.my_tendencies);
  for(const [cls,symbol,label,copy] of [['love','♥',d.love_heading,d.love_list],['hate','×',d.hate_heading,d.hate_list]]){
   const h=Q(p,'.taste.'+cls+' h3'),symbolEl=el('span','',symbol);symbolEl.setAttribute('aria-hidden','true');
   h.replaceChildren(symbolEl,document.createTextNode(' '+str(label)));text(p,'#about-'+cls,copy);
  }
  text(p,'.connect-section h3',d.connect_heading);text(p,'.connect-section>p',d.connect_intro);text(p,'.about-end',d.footer);
  const links=arr(d.links).map(v=>{const a=externalLink('profile-link',v.url);const initial=el('span','initial',v.initial);initial.setAttribute('aria-hidden','true');const arrow=el('span','link-arrow','↗');arrow.setAttribute('aria-hidden','true');a.append(initial,el('span','link-name',v.title),arrow);return a});
  Q(p,'.profile-links').replaceChildren(...links);
 }
 function renderCharacters(d){
  const p=header('characters',d);
  const next={};const cards=arr(d.characters).map((v,i)=>{
   const id='cms-character-'+i;const item={name:str(v.name),role:str(v.role),appearance:str(v.appearance),clothing:str(v.clothing),negative:str(v.negative)};next[id]=item;
   const card=el('button','character-card'+(v.featured?' owner':''));card.type='button';card.dataset.character=id;
   const canOpen=!!typesFor(item).length;card.disabled=!canOpen;card.setAttribute('aria-label',item.name+(canOpen?' 프롬프트 보기':' 프롬프트 없음'));
   if(canOpen)card.setAttribute('aria-haspopup','dialog');
   const body=el('span','character-body');if(item.role)body.append(el('small','character-role',item.role));
   body.append(el('strong','character-name',item.name));const label=el('span','prompt-label',canOpen?(str(d.prompt_button)||'PROMPT'):'프롬프트 없음');
   if(canOpen){const plus=el('b','', '+');plus.setAttribute('aria-hidden','true');label.append(plus)}
   body.append(label);card.append(image('character-photo',{image:v.image,alt:v.alt||item.name+' 일러스트'}),body);
   card.addEventListener('click',()=>openPrompt(id,card));return card;
  });
  // Keep a prompt dialog already opened during the initial fetch usable.
  if(promptDialog.open){promptDialog.addEventListener('close',()=>renderCharacters(d),{once:true});return}
  Object.keys(characters).forEach(k=>delete characters[k]);Object.assign(characters,next);
  Q(p,'.character-grid').replaceChildren(...cards);
 }
 function validDate(value){const s=str(value);if(!/^\d{4}-\d\d-\d\d$/.test(s))return false;const date=new Date(s+'T00:00:00Z');return !isNaN(date.getTime())&&date.toISOString().slice(0,10)===s}
 function renderDream(d,id='dream'){
  const p=header(id,d);
  if(d.menu_title)menuName(id,d.menu_title);
  const eyebrow=Q(p,'.dream-eyebrow');if(eyebrow){eyebrow.textContent=str(d.eyebrow);eyebrow.hidden=!str(d.eyebrow).trim()}
  setImage(Q(p,'.dream-heart'),d.gem_image,'');
  const start=Q(p,'.dream-start');
  if(validDate(d.start_date)){start.setAttribute('datetime',d.start_date);start.textContent=d.start_date.replaceAll('-','.');refreshDreamDays()}
  const portraits=arr(d.portraits).map(v=>{const f=el('figure','dream-portrait'),cap=el('figcaption');cap.append(el('span','',v.first_name),el('span','',v.last_name));f.append(image('dream-photo',v),cap);return f});
  Q(p,'.dream-pair').replaceChildren(...portraits);
  setImage(Q(p,'.dream-feature img'),d.feature_image,d.feature_alt);
  Q(p,'.dream-story blockquote').replaceChildren(...str(d.quote).split(/\r?\n/).filter(l=>l.trim()).map(l=>el('p','',l)));
  text(p,'.dream-love-phrase',d.love_phrase);Q(p,'.dream-love-phrase').hidden=!str(d.love_phrase).trim();text(p,'.dream-album-title',d.album_title);text(p,'.dream-footer',d.footer);
  const singles=arr(d.singles).map(v=>{const f=el('figure','dream-gallery-figure');f.append(image('dream-photo',v));if(v.name)f.append(el('figcaption','',v.name));return f});
  const couples=arr(d.couples).map(v=>{const f=el('figure','dream-gallery-figure');f.append(image('dream-photo',v));return f});
  Q(p,'.dream-singles').replaceChildren(...singles);Q(p,'.dream-couples').replaceChildren(...couples);
 }
 function renderLovers(d){
  const p=header('lovers',d);setImage(Q(p,'.lovers-hero img'),d.main_image,d.main_alt);
  const accentKey={champagne:'ahoon',rose:'woojoo',platinum:'aoi'};const byName=new Map();
  const people=arr(d.characters).map(v=>{const li=el('li','lovers-person'),key=accentKey[v.accent]||'aoi';li.dataset.lover=key;byName.set(str(v.name),key);
   li.append(el('strong','lovers-name',v.name));const label='OWNER · '+str(v.owner);
   li.append(webUrl(v.owner_url)?externalLink('lovers-owner',v.owner_url,label):el('span','lovers-owner',label));return li});
  const peopleList=Q(p,'.lovers-people');peopleList.replaceChildren(...people);
  p.querySelectorAll('.lovers-scene').forEach(n=>n.remove());
  const scenes=arr(d.scenes).map((v,i)=>{
   const f=el('figure','lovers-scene');f.dataset.scene=String(i+2);
   f.append(image('lovers-art',v));
   const cap=el('figcaption','lovers-caption'),ul=el('ul','lovers-lines');
   for(const line of arr(v.dialogue)){
    const li=el('li','lovers-line');li.dataset.speaker=byName.get(str(line.speaker))||'aoi';
    li.append(el('span','lovers-speaker',line.speaker),el('span','lovers-speech',line.text));ul.append(li);
   }
   if(ul.children.length){cap.append(ul);f.append(cap)}return f;
  });
  Q(p,'.detail-scroll').append(...scenes);
 }
 function plotRuns(items){
  const runs=[],collections=new Map();
  for(const item of items){
   const name=str(item.collection).trim();
   if(name){
    if(!collections.has(name)){const run={name,items:[]};collections.set(name,run);runs.push(run)}
    collections.get(name).items.push(item)
   }else{
    const previous=runs[runs.length-1];if(previous&&!previous.name)previous.items.push(item);else runs.push({name:'',items:[item]})
   }
  }return runs;
 }
 function renderPlots(d){
  const p=header('plots',d),scroll=Q(p,'.detail-scroll'),runs=plotRuns(arr(d.plots));
  function card(v,heading){
   const c=el('article','plot-card'),body=el('div','plot-body');
   body.append(el(heading,'plot-title',v.title),el('p','plot-description',v.description));
   const link=externalLink('plot-link',v.url,str(d.button_label)||'바로가기');const arrow=el('span','','↗');arrow.setAttribute('aria-hidden','true');
   link.append(' ',arrow);link.setAttribute('aria-label',str(v.title)+' 리핀에서 열기 (새 탭)');body.append(link);c.append(image('plot-cover',{image:v.image,alt:v.alt||str(v.title)+' 대표 일러스트'}),body);return c;
  }
  const blocks=runs.map((run,i)=>{
   const grid=el('div',!run.name&&run.items.length===1&&i===runs.length-1?'plot-last':'plot-grid');
   grid.append(...run.items.map(v=>card(v,run.name?'h4':'h3')));
   if(!run.name)return grid;
   const section=el('section','plot-collection');const title=el('h3','plot-collection-title',run.name);title.id='plot-group-'+i;section.setAttribute('aria-labelledby',title.id);section.append(title,grid);return section;
  });scroll.replaceChildren(...blocks);
 }
 function renderConsideration(d){
  const p=header('consideration',d);text(p,'.consideration-notice',d.notice);
  const groups=new Map(),gemTypes=['jellyfish','pearl','shell','conch'],allowed=new Set(gemTypes);
  const legacy={burgundy:'shell',platinum:'pearl',black:'jellyfish',rose:'conch'};
  function gemFor(item){
   if(allowed.has(item.gem))return item.gem;
   if(Object.hasOwn(legacy,str(item.gem)))return legacy[item.gem];
   let hash=0;for(const c of str(item.name)+'|'+str(item.category))hash=(Math.imul(hash,31)+c.codePointAt(0))>>>0;
   return gemTypes[hash%gemTypes.length];
  }
  for(const entry of arr(d.entries)){
   const category=str(entry.category).trim()||'기타';if(!groups.has(category))groups.set(category,[]);groups.get(category).push(entry);
  }
  const nodes=[...groups].map(([category,items],i)=>{
   const group=el('li','consideration-group'),h=el('h3','consideration-category',category);h.id='consideration-group-'+(i+1);
   const memberList=el('ul','consideration-members'+(items.length===1?' single':''));memberList.setAttribute('aria-labelledby',h.id);
   for(const item of items){
    const li=el('li','consideration-member'),gem=el('span','consideration-gem');gem.dataset.gem=gemFor(item);gem.setAttribute('aria-hidden','true');
    li.append(gem,el('span','consideration-name',item.name));memberList.append(li);
   }group.append(h,memberList);return group;
  });Q(p,'.consideration-groups').replaceChildren(...nodes);
 }
 function renderEpilogue(d){
  const p=page('epilogue');menuName('epilogue',d.page_title);if(d.page_title)p.setAttribute('aria-label',d.page_title);
  setImage(Q(p,'.cover-image'),d.image,d.image_alt);setImage(byId('epilogueGem'),d.gem_image,'');
  text(p,'.epilogue-title',d.greeting);
  const b=byId('backHome'),arrow=el('span','','←');arrow.setAttribute('aria-hidden','true');b.replaceChildren(arrow,document.createTextNode(' '+str(d.button_label||'BACK TO HOME')));
 }
 const renderers={home:renderHome,about:renderAbout,characters:renderCharacters,dream:renderDream,lovers:renderLovers,plots:renderPlots,consideration:renderConsideration,epilogue:renderEpilogue};
 async function refreshWorld(){
  const jobs=Object.entries(renderers).map(async ([name,render])=>{
   const response=await fetch('./data/world/'+name+'.json',{cache:'no-store'});
   if(!response.ok)throw new Error(name+' HTTP '+response.status);
   const data=await response.json();
   if(!data||typeof data!=='object'||Array.isArray(data))throw new Error(name+' invalid data');
   render(data);
  });
  const results=await Promise.allSettled(jobs);
  const errors=results.filter(r=>r.status==='rejected');
  if(errors.length){
   console.warn('Some CMS files could not be loaded.',errors.map(e=>e.reason));
   const warning=el('p','world-content-warning','일부 최신 콘텐츠를 불러오지 못했습니다. 잠시 뒤 새로고침해 주세요.');warning.setAttribute('role','status');
   Q(document,'main.book').insertBefore(warning,Q(document,'.pager'));
  }
  document.documentElement.dataset.cmsReady=errors.length?'partial':'true';
 }
 // Local file preview keeps the approved static HTML; on GitHub Pages use current JSON.
 if(location.protocol==='https:'||location.protocol==='http:')refreshWorld();
})();
