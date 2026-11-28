"use strict";
const stations=[
 {id:1,asset:"mangrove",city:"海口",theme:"湿地",short:"东寨港红树林",name:"海口东寨港红树林国家级自然保护区",brief:"在潮汐之间，看红树林如何守护海岸。",science:"这里是我国首个红树林湿地类国家级自然保护区，被誉为 “中国红树植物基因库”。通过退塘还林、智能管护持续开展生态修复，水质、鸟类种群稳步提升，成功繁育国家一级保护野生植物红榄李。同步挖掘蓝碳价值，打造4A景区与乡村文旅，实现生态保护与惠民增收协同发展。",watch:"留意红树林露出水面的根。它们形状各异，与潮间带的生存环境密切相关。"},
 {id:2,asset:"boao",city:"琼海",theme:"零碳",short:"博鳌零碳示范区",name:"琼海博鳌零碳示范区（东屿岛）",brief:"一座岛，如何让日常运行更低碳？",science:"由住建部与海南省政府共建，是国内首个依托更新改造实现全域零碳运行的海岛样本。集成光伏、长时储能构建“光储直柔”系统，推行绿色交通与固废资源化，碳排放清零并获得国际零碳认证，为热带区域低碳转型提供可复制方案，是绿色低碳对外展示窗口。",watch:"找找屋顶、地砖与百叶上的光伏设施，看看建筑的哪些部位也能发电。"},
 {id:3,asset:"rainforest",city:"五指山",theme:"雨林",short:"五指山与毛纳村",name:"海南热带雨林国家公园五指山片区及水满乡毛纳村",brief:"从热带雨林到山间茶园，观察人与自然怎样共处。",science:"五指山片区是海南水源头、热带北缘物种基因库，海南长臂猿种群稳步增长。通过生态管护员、地役权改革、生态积分等机制推动社区共建。毛纳村立足不砍树底线，发展五指山红茶与茶旅融合，把生态优势转化为产业收益，打造雨林乡村振兴样板。",watch:"观察雨林、村落与茶园之间的空间关系，想想哪些日常生产方式能与雨林保护并存。"},
 {id:4,asset:"port",city:"洋浦",theme:"绿港",short:"洋浦绿色港区",name:"洋浦经济开发区绿色临港产业带",brief:"从靠泊到装卸，读懂一座港口的绿色转型。",science:"洋浦坚持生态优先、港产协同，建设四星级绿色港口，配套岸电、光伏，实施珊瑚保护性移植。依托海上风电打造绿电制氢、绿色甲醇产业链，建成海南首个碳中和物流园区，落地“双碳”服务平台，推动临港物流、港航产业向低碳、绿色自贸港港口转型。",watch:"留意码头装卸与岸边供电设施。港口绿色化不只发生在海上，也发生在每一次靠泊和搬运中。"},
 {id:5,asset:"energy",city:"昌江",theme:"绿能",short:"昌江清洁能源产业园",name:"海南（昌江）清洁能源高新技术产业园",brief:"板上发电，板下种植，观察一块地如何兼顾两种用途。",science:"由资源枯竭型矿区转型而来，依托海南唯一核电基地，布局“一园四区”。玲龙一号小堆项目有序推进，发展核电新材料、农光互补，大力布局海上风电，构建风、光、核、储多能互补体系，集聚下游绿色产业，打造自贸港清洁能源产业中心。",watch:"看看光伏板的高度与间距，想想怎样给需要不同光照的作物留出合适的生长空间。"},
 {id:6,asset:"wind",city:"东方",theme:"绿造",short:"东方明阳风电装备基地",name:"东方明阳新能源高端装备产业基地",brief:"一片风机叶片，串起研发、测试、制造与出海。",science:"海南首个海上风电装备制造链主基地，省级重点项目，主攻8—16MW抗台风风机与超长叶片，配套整机测试平台。依托临港优势形成 “研发—智造—出海” 链条，带动上下游企业集聚，谋划海上风电+绿氢+海洋牧场新业态，服务全省并辐射东南亚。",watch:"从超长叶片的外形和运输方式，想想大型装备为什么适合靠近港口制造。"},
 {id:7,asset:"ocean",city:"三亚",theme:"深海",short:"崖州湾科技城",name:"三亚崖州湾科技城",brief:"沿着科考船的航线，把目光投向深海。",science:"我国深海科创核心阵地，是“奋斗者”号常态化母港。布局立体蓝碳观测系统、海洋负排放国际大科学计划，依托全球种质资源中转基地培育水产良种。集聚科研院所与涉海企业，贯通深海装备、蓝碳、海洋牧场、种业孵化链条，践行向海图强战略。",watch:"留意科考船与水下观测设备各自的用途，了解科研人员如何在看不见的深海持续记录。"}
];
const paths={
 leaf:'<path d="M20 5c-6-.7-11 2-12 7-1 4 2 6 6 4 5-2 6-7 6-11Z"/><path d="M4 20c2-3 7-7 12-10"/>',
 map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',
 user:'<circle cx="12" cy="7.5" r="3.6"/><path d="M4.5 20v-2a7.5 6 0 0 1 15 0v2"/>',
 back:'<path d="m15 18-6-6 6-6"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 stamp:'<rect x="4.5" y="3" width="15" height="18" rx="2"/><path d="m8 10 2 2 5-5M8 16h8"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.2"/><path d="m4 17 5-5 4 4 3-5 4 5"/>',
 camera:'<path d="M4 7h4l2-3h4l2 3h4v13H4z"/><circle cx="12" cy="13" r="3.5"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8v.1"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v2"/>',
 shoe:'<path d="M3 13c2 0 4 2 6 1s3-5 3-5l3 2 2 3 4 1v4H3zM3 19v2h18v-2M13 13l2-1m0 3 2-1"/>',
 compass:'<path d="m12 3 6 16-6-3-6 3z"/>',
 down:'<path d="M12 3v12m-5-4 5 5 5-5M4 17v4h16v-4"/>',
};
const icon=(key)=>`<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[key]||""}</svg>`;
const siteURL=new URL(location.href);
siteURL.search=""; siteURL.hash="";
const origin=/^https?:$/.test(siteURL.protocol)?siteURL.href:"";
const shareQR=origin?greenIslandQR(origin):null;
const fresh=()=>({records:{},nick:"绿岛观察员",posters:[],showLocks:false});
let state=fresh();
try{const saved=JSON.parse(localStorage.getItem("green-island-v1")||"{}"); for(const key of Object.keys(state)){if(Object.prototype.hasOwnProperty.call(saved,key))state[key]=saved[key]}}catch{}
const app=document.getElementById("app"), dialog=document.getElementById("dialog"), t=document.getElementById("toast");
let timer, drafts=[], draftID=0, busy=false, generation=0, lastPoster=null, posterReturn="#map", pendingPoster=null;
const safe=(s)=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=(x)=>Number(x).toLocaleString("zh-CN");
function save(){try{localStorage.setItem("green-island-v1",JSON.stringify(state));return true}catch{toast("浏览器未能保存记录，本次仍可继续体验");return false}}
function toast(s){t.textContent=s;t.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>t.classList.remove("show"),3100)}
const localDate=(t)=>new Intl.DateTimeFormat("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:"Asia/Shanghai"}).format(new Date(t));
const count=()=>Object.keys(state.records).length;
const score=()=>count()*100;
const track=(type,stationId)=>window.GreenIslandMetrics?.track(type,stationId);
const locked=(id)=>state.showLocks && id>4 && !state.records[id];
function tier(n){return n===7?"绿岛王者 · 零碳先锋":n===6?"绿岛守护者 · 网络生态观察员":n>=4?"绿岛探索家 · 网络生态观察员":"绿岛体验官 · 网络生态观察员"}
const artURL=name=>`assets/${name}-v7.webp`;
const img=(name,alt="",attrs="")=>`<img src="${artURL(name)}" alt="${safe(alt)}" ${attrs}>`;
const mark=(cls="")=>`<img src="assets/mark.svg" class="${cls}" alt="">`;
const action=(label,a,cls="primary",key="")=>`<button type="button" class="btn ${cls}" data-action="${a}">${key?icon(key):""}${label}</button>`;
const link=(label,route,cls="primary",key="")=>`<button type="button" class="btn ${cls}" data-go="${route}">${key?icon(key):""}${label}</button>`;
const closeBtn=()=>`<button class="circle" type="button" data-action="close" aria-label="关闭">${icon("close")}</button>`;
function nav(which){return `<nav class="nav" aria-label="主导航">${[["map","首页","map"],["me","我的","user"]].map(([i,l,k])=>`<button data-go="#${i}" ${which===i?'aria-current="page"':""}><span>${icon(k)}</span><span>${l}</span></button>`).join("")}</nav>`}
function head(title,back="#map"){return `<header class="pagehead"><button class="circle" data-go="${back}" aria-label="返回">${icon("back")}</button><b>${title}</b><span></span></header>`}
function mast(title,desc,end="",graphic=false){return graphic?`<header class="mast mast-graphic"><h1 class="sr">“绿岛”探索打卡</h1><img class="mast-art-title" src="assets/mast-title-v7.png" alt="生态观察手记。跟随采风路线，开启七站生态观察。"><div class="mast-date">${end}</div></header>`:`<header class="mast mast-profile"><div class="spread"><div class="row">${icon("leaf")}<div class="brand">绿岛 · 生态观察手记</div></div>${end}</div><h1 class="serif">${title}</h1><p class="mast-sub">${desc}</p></header>`}
function meter(){return `<div class="stats"><div><p class="label">打卡进度</p><div class="metric">${count()} <small>/ 7 站</small></div><div class="rule"><span style="width:${count()/7*100}%"></span></div></div><div><p class="label">绿岛能量</p><div class="metric">${fmt(score())} <small>点</small></div></div></div>`}
function cover(){return `<main class="screen cover official-cover" aria-label="绿岛登岛页">
 <h1 class="sr">生态文明谱新篇 · 开放自贸港｜绿岛海南生态云打卡</h1>
 <figure class="official-key-visual">
  <div class="cover-design"><img class="cover-bg" src="assets/cover-background-v7.webp" width="1440" height="2560" fetchpriority="high" decoding="async" alt="生态文明谱新篇·开放自贸港网络主题宣传系列活动，2026年11月30日到12月4日。支持单位中国互联网发展基金会，制作推广单位海南广电文旅中心。"><img class="cover-title" src="assets/cover-title-v7.png" width="840" height="623" alt=""></div>
 </figure>
 <footer class="official-entry">
  <p class="official-entry-label">成为网络生态观察员 · 云端探索海南七站</p>
  <button type="button" class="btn enter-art" data-go="#map"><img src="assets/enter-v7.png" width="244" height="48" alt="欢迎登岛"></button>
  <p class="cover-hint">跟随一条路线，发现海南的七种绿色</p>
 </footer>
 </main>`}
// Coordinates measured against the 1937 × 2047 numbered reference.
const mapPins=[[1440,678],[1402,954],[841,1338],[564,978],[504,1168],[448,1361],[714,1561]];
function mapPin(s){const [x,y]=mapPins[s.id-1],done=!!state.records[s.id],closed=locked(s.id);return `<button type="button" class="pin ${done?"done":closed?"locked":""}" aria-label="第${s.id}站 ${s.city} ${s.short}${done?" 已打卡":closed?" 未解锁":""}" data-action="station-${s.id}" style="--x:${100*x/1937}%;--y:${100*y/2047}%"><img src="assets/pin-${done?"done":s.id}-v7.png" width="21" height="21" alt=""></button>`}
function mapView(){return `<main class="screen with-nav map-screen">${mast("“绿岛”探索打卡","跟随采风路线，开启七站生态观察。",'<span class="route-tag">11.30 — 12.04</span>',true)}
 <div class="container">${meter()}<section class="map-wrap" aria-label="海南岛活动路线示意图"><div class="map"><img class="island-art" src="assets/map-art-v7.webp" width="1560" height="1649" alt=""><img class="map-art-title" src="assets/map-caption-v7.png" width="206" height="50" alt="海南岛 · 生态观察打卡路线。点选站点查看详情。">${stations.map(mapPin).join("")}</div>
 <div class="legend"><span><img src="assets/pin-available-v7.png" alt="">可打卡</span><span><img src="assets/pin-done-v7.png" alt="">已打卡</span>${state.showLocks?'<span><i></i>未解锁</span>':''}</div></section>
 <div class="route-list"><div class="spread"><h2 class="sectiontitle">生态观察路线打卡清单</h2><span class="small muted">按采风顺序</span></div>${stations.map(s=>`<button class="station-item" data-action="station-${s.id}">${img(s.asset,"",'loading="lazy"')}<span class="swords"><strong>${s.short}</strong><br><span class="small muted">第 ${s.id} 站 · ${s.city} · ${s.theme}</span></span><span class="pill ${locked(s.id)?"locked":""}">${state.records[s.id]?"已打卡":locked(s.id)?"未解锁":"可打卡"}</span></button>`).join("")}</div>
 <div class="map-poster">${action("生成打卡海报","poster","primary full","stamp")}</div>
 </div>${nav("map")}
 <button type="button" class="rules-float" data-action="rules" aria-describedby="rules-move-hint" title="轻点查看规则，按住拖动">${icon("info")}<span>打卡规则</span><span class="rules-grip" aria-hidden="true"></span></button>
 <span id="rules-move-hint" class="sr">轻点打开打卡规则，按住可拖动按钮。</span>
 </main>`}
function detail(s){const rec=state.records[s.id];return `<main class="screen">${head("站点详情")}
 <div class="container stack">
 <article class="station-hero">${img(s.asset,`${s.short}主题插画`)}<span class="image-tag">场景插画</span><p class="eyebrow">第 ${String(s.id).padStart(2,"0")} 站 · ${s.city} · ${s.theme}</p><h1 class="serif">${s.short}</h1><p>${s.brief}</p></article>
 <article class="panel stack"><div class="spread"><h2 class="sectiontitle">点位介绍</h2><span class="pill">${s.theme}观察</span></div><h3 class="label">${s.name}</h3><p class="bodycopy">${safe(s.science)}</p><div class="feature"><b>本站观察任务</b>${s.watch}</div></article>
 <article class="panel stack"><h2 class="sectiontitle">考察团现场掠影</h2>${`<button class="station-item" data-action="art-${s.id}">${img(s.asset,"")}<span class="swords label">本站场景预览<br><span class="small muted">主题插画 · 非活动实拍</span></span></button>`}<p class="note">活动现场图片以正式发布为准。</p></article>
 <div class="detail-buttons">${link("本站打卡记录",`#records/${s.id}`,"soft")}${rec?'<button class="btn primary" disabled>已完成打卡</button>':locked(s.id)?'<button class="btn primary" disabled>暂未解锁</button>':link("立即打卡",`#checkin/${s.id}`,"primary","stamp")}</div>
 </div></main>`}
function photoGrid(items,edit){return `<div class="photo-grid">${items.map((src,i)=>`<div class="photo"><button class="photo-open" data-action="${edit?"draftpic":"recordpic"}-${i}" aria-label="查看第 ${i+1} 张照片"><img src="${safe(src)}" alt="打卡照片 ${i+1}"></button>${edit?`<button type="button" class="remove" data-action="remove-${i}" aria-label="移除第 ${i+1} 张照片">×</button>`:""}</div>`).join("")}</div>`}
function checkin(s){return `<main class="screen">${head("照片打卡",`#station/${s.id}`)}<div class="container stack sectiongap">
 <div class="panel spread"><div><p class="eyebrow">第 ${s.id} 站 · ${s.theme}</p><h1 class="sectiontitle">${s.short}</h1></div><span class="pill">+100 绿岛能量</span></div>
 <div class="panel stack"><div class="spread"><h2 class="sectiontitle">添加打卡照片</h2><span class="pill" id="photo-count">${drafts.length} / 5</span></div>
 <p class="note">至少添加 1 张照片，最多 5 张。照片仅保存在当前浏览器，不会上传。活动后台只记录匿名打卡行为。没有准备照片，也可使用示例插画。</p>
 <div id="draft-grid">${photoGrid(drafts,true)}</div>
 <label class="uploadbox ${drafts.length>=5?"noshow":""}" id="upload-box">${icon("camera")}<strong>从手机选择照片</strong><input type="file" id="photo-file" accept="image/*" multiple><span class="small">支持相册选择与拍照（视设备而定）</span></label>
 ${action("使用本站示例插画","sample","soft","image")}</div>
 <button class="btn primary full" id="submit" data-action="submit" ${!drafts.length||busy?"disabled":""}>完成打卡</button>
 </div></main>`}
function me(){return `<main class="screen profile with-nav">${mast("我的绿岛","收集你的观察足迹和绿岛能量。",'<span class="route-tag">审核样稿</span>')}<div class="container">
 <div class="panel profile-top">${mark("avatar")}<div class="profile-body"><h2 class="sectiontitle">${safe(state.nick)}</h2><p class="small muted">网络生态观察员</p></div>${action("改昵称","nick","soft")}</div>${meter()}
 <div class="panel sectiongap stack"><h2 class="sectiontitle">我的观察记录</h2><div class="actions">${link("我的打卡记录","#records","soft","stamp")}${link("海报历史","#history","soft","image")}</div><div class="mini-track">${stations.map(s=>`<span class="${state.records[s.id]?"on":""}">${s.city}${state.records[s.id]?" ✓":""}</span>`).join("")}</div></div>
 <button class="btn link full sectiongap" data-action="demo-info">审核说明</button></div>${nav("me")}</main>`}
function records(s){const rec=s?state.records[s.id]:null;return `<main class="screen">${head(s?"本站打卡记录":"我的打卡记录",s?`#station/${s.id}`:"#me")}<div class="container stack sectiongap">${s?`
 <div class="panel stack"><div class="spread"><h1 class="sectiontitle">${s.short}</h1><span class="pill">${rec?"已打卡":"未打卡"}</span></div>
 ${rec?`<p class="note">${localDate(rec.time)} · 获得 100 绿岛能量 · ${rec.photos.length} 张照片</p><div class="photo-grid" aria-live="polite"></div>`:`<div class="empty">${icon("camera")}本站暂无打卡照片</div>${link("返回站点",`#station/${s.id}`)}`}</div>`:
 `<div class="panel"><h1 class="sectiontitle">已完成 ${count()} / 7 站</h1><p class="note">打开已打卡站点，回看你添加的照片。</p></div>${count()?stations.filter(x=>state.records[x.id]).map(x=>`<button class="record-item" data-go="#records/${x.id}">${img(x.asset,"")}<span class="swords"><strong>${x.short}</strong><br><span class="note">${localDate(state.records[x.id].time)} · ${state.records[x.id].photos.length} 张</span></span><span class="pill">已打卡</span></button>`).join(""):`<div class="empty">${icon("stamp")}还没有打卡记录</div>${link("去探索绿岛","#map")}`}`}
 </div></main>`}
function result(s){return `<main class="screen">${head("打卡完成",`#station/${s.id}`)}<div class="container stack">
 <article class="station-hero">${img(s.asset,`${s.short}主题插画`)}<p class="eyebrow">第 ${s.id} 站 · ${s.city}</p><h1 class="serif">打卡成功</h1><p>${s.short}</p></article>
 <div class="success-key"><div><b>+100</b><br><span>绿岛能量 · 观察进度 ${count()} / 7 站</span></div></div>
 ${action("生成专属打卡海报","poster","primary","stamp")}
 <div class="actions">${link("查看本站记录",`#records/${s.id}`,"soft")}${link("返回地图","#map","soft","map")}</div>
 </div></main>`}
function poster(){return `<main class="screen">${head("我的海报",posterReturn)}<div class="container stack sectiongap">
 <div class="spread"><h1 class="sectiontitle">绿岛体验馆</h1><span class="pill">${count()} / 7 站</span></div>
 <div class="poster-preview" id="poster-preview"><p style="color:#f5f9da;padding:20px">正在绘制海报…</p></div>
 ${action("保存海报图片","save-poster","primary","down")}
 <div class="actions">${action("复制分享文案","copy-share","soft")}${action("重新生成","regen","soft")}</div>
 <p class="note">手机若无法直接保存，点击海报放大后可尝试长按保存。${shareQR?"海报二维码指向当前活动页。":""}</p>
 </div></main>`}
function historyView(){return `<main class="screen">${head("海报历史","#me")}<div class="container stack sectiongap"><h1 class="sectiontitle">已生成海报</h1>
 ${state.posters.length?state.posters.map((p,i)=>`<button class="record-item" data-action="past-${i}">${img("poster-background","")}<span class="swords"><strong>${safe(p.nick)} · ${p.count} 站</strong><br><span class="note">${localDate(p.time)} · ${safe(tier(p.count))}</span></span><span class="pill">查看</span></button>`).join(""):'<div class="empty">打卡后就可以生成专属海报。</div>'}
 </div></main>`}
let currentHistorical=null;
function route(){const [page,id]=location.hash.slice(1).split("/");return [page||"cover",stations.find(x=>x.id===Number(id))]}
function go(h){if(!h.startsWith("#"))return;if(h===location.hash){render();return}location.hash=h}
function render(){
 if(dialog.open)dialog.close();
 updateRulesPosition=null;
 let [p,s]=route();
 if(p==="checkin"&&(!s||state.records[s.id]||locked(s.id))){go(s?`#station/${s.id}`:"#map");return}
 if(p==="result"&&(!s||!state.records[s.id])){go("#map");return}
 if(p==="poster"&&!count()){go("#map");return}
 if(p==="checkin"&&draftID!==s.id){draftID=s.id;drafts=[]}
 const pages={cover,map:mapView,station:()=>s?detail(s):mapView(),checkin:()=>checkin(s),me,records:()=>records(s),result:()=>result(s),poster,history:historyView};
 app.innerHTML=(pages[p]||cover)();
 window.scrollTo(0,0);
 if(p==="map"||(p==="station"&&!s))bindRulesFloat();
 if(p==="poster")drawPoster(currentHistorical||lastPoster||{time:Date.now(),count:count(),nick:state.nick,score:score()});
 if(p==="records"&&s&&state.records[s.id])loadRecordPhotos(s.id);
}
// Rule button is positioned within the app frame, above the bottom navigation.
const rulesPositionKey="green-island-rules-position";
let rulesPosition=null, updateRulesPosition=null;
try {
 const position=JSON.parse(localStorage.getItem(rulesPositionKey)||"null");
 if(position&&Number.isFinite(position.x)&&Number.isFinite(position.y))rulesPosition=position;
}catch{}
function bindRulesFloat(){
 const button=app.querySelector(".rules-float");
 const navBar=app.querySelector(".nav");
 const masthead=app.querySelector(".mast");
 if(!button||!navBar)return;
 const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
 let drag=null, suppressClick=false;
 function bounds(){
  const appRect=app.getBoundingClientRect(), navRect=navBar.getBoundingClientRect();
  const inset=Math.max(12,Number.parseFloat(window.getComputedStyle(masthead).paddingTop)||0);
  const x0=Math.max(8,appRect.left+10), y0=inset;
  return {x0,y0,x1:Math.max(x0,Math.min(appRect.right-10,document.documentElement.clientWidth-8)-button.offsetWidth),y1:Math.max(y0,Math.min(navRect.top,window.innerHeight)-10-button.offsetHeight)};
 }
 function setAt(x,y,b){
  const left=clamp(x,b.x0,b.x1),top=clamp(y,b.y0,b.y1);
  button.style.left=left+"px";button.style.top=top+"px";button.style.right="auto";button.style.bottom="auto";
  return {left,top};
 }
 updateRulesPosition=()=>{
  if(!button.isConnected||drag)return;
  const b=bounds();
  setAt(b.x0+(b.x1-b.x0)*(rulesPosition?.x??1),b.y0+(b.y1-b.y0)*(rulesPosition?.y??1),b);
 };
 updateRulesPosition();
 button.addEventListener("pointerdown",e=>{
  if(drag||!e.isPrimary||e.button!==0)return;
  suppressClick=false;
  const r=button.getBoundingClientRect();
  drag={id:e.pointerId,startX:e.clientX,startY:e.clientY,left:r.left,top:r.top,moved:false};
  button.setPointerCapture(e.pointerId);
 });
 button.addEventListener("pointermove",e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.startX,dy=e.clientY-drag.startY;
  if(!drag.moved&&Math.hypot(dx,dy)<7)return;
  drag.moved=true;button.classList.add("dragging");
  setAt(drag.left+dx,drag.top+dy,bounds());
 });
 function finish(e){
  if(!drag||e.pointerId!==drag.id)return;
  const moved=drag.moved,id=drag.id;drag=null;
  button.classList.remove("dragging");
  if(moved){
   suppressClick=true;
   const b=bounds(),r=button.getBoundingClientRect(),p=setAt(r.left,r.top,b);
   rulesPosition={x:b.x1>b.x0?(p.left-b.x0)/(b.x1-b.x0):(rulesPosition?.x??1),y:b.y1>b.y0?(p.top-b.y0)/(b.y1-b.y0):(rulesPosition?.y??1)};
   try{localStorage.setItem(rulesPositionKey,JSON.stringify(rulesPosition))}catch{}
  }
  if(button.hasPointerCapture(id))button.releasePointerCapture(id);
 }
 for(const type of ["pointerup","pointercancel","lostpointercapture"])button.addEventListener(type,finish);
 button.addEventListener("click",e=>{
  if(suppressClick&&(e.detail!==0||e.pointerType)){suppressClick=false;e.preventDefault();e.stopPropagation()}
 });
}
window.addEventListener("resize",()=>updateRulesPosition?.());
window.addEventListener("hashchange",render);
function open(title,contents){dialog.innerHTML=`<div class="modal"><div class="spread"><h2 id="dialog-title">${title}</h2>${closeBtn()}</div>${contents}</div>`;if(!dialog.open)dialog.showModal()}
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
let photoDB, recCache={};
function db(){if(!photoDB)photoDB=new Promise((resolve,reject)=>{const req=indexedDB.open("green-island-photos",1);req.onupgradeneeded=()=>req.result.createObjectStore("photos");req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});return photoDB}
async function setPhotos(id,photos){recCache[id]=photos;const d=await db();await new Promise((res,rej)=>{const tx=d.transaction("photos","readwrite");tx.objectStore("photos").put(photos,id);tx.oncomplete=res;tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)})}
async function getPhotos(id){if(recCache[id])return recCache[id];try{const d=await db();const v=await new Promise((res,rej)=>{const r=d.transaction("photos").objectStore("photos").get(id);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});return recCache[id]=v||[]}catch{return []}}
async function loadRecordPhotos(id){const photos=await getPhotos(id);if(route()[0]!=="records"||route()[1]?.id!==id)return;const g=app.querySelector(".photo-grid");if(g)g.outerHTML=photos.length?photoGrid(photos,false):'<p class="note">当前浏览器无可回看的照片。</p>'}
function updateDraft(){
 const c=document.getElementById("photo-count");
 if(!c)return;
 c.textContent=`${drafts.length} / 5`;document.getElementById("draft-grid").innerHTML=photoGrid(drafts,true);
 document.getElementById("upload-box").classList.toggle("noshow",drafts.length>=5);
 document.getElementById("submit").disabled=!drafts.length||busy;
 const sample=app.querySelector('[data-action="sample"]');if(sample)sample.disabled=drafts.length>=5||busy;
}
function asImage(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src})}
async function compress(file){const url=URL.createObjectURL(file);try{const im=await asImage(url);const k=Math.min(1,1100/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement("canvas");c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));const ctx=c.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,c.height);return c.toDataURL("image/jpeg",.76)}finally{URL.revokeObjectURL(url)}}
document.addEventListener("change",async e=>{if(e.target.id!=="photo-file")return;const input=e.target, id=draftID;if(busy)return;
 const selected=[...input.files];if(!selected.length)return;busy=true;updateDraft();let invalid=0;const clamped=selected.slice(0,5-drafts.length);for(const f of clamped){try{if(f.size>22*1024*1024)throw Error();const photo=await compress(f);if(route()[0]==="checkin"&&route()[1]?.id===id&&drafts.length<5)drafts.push(photo)}catch{invalid++}}
 input.value="";busy=false;updateDraft();if(invalid)toast("有照片无法读取，请使用 JPG、PNG 或 WebP（每张不超过 22 MB）");else if(selected.length>clamped.length)toast("每个站点最多添加 5 张照片");
});
function snapshot(){return {time:Date.now(),count:count(),nick:state.nick,score:score()}}
let canvasURL=null,canvasBlob=null;
function fit(c,s,w,start,min){let size=start;while(size>min){c.font=`700 ${size}px system-ui, PingFang SC, Microsoft YaHei, sans-serif`;if(c.measureText(s).width<=w)break;size-=2}return c.font}
async function drawPoster(p){
 const id=++generation;canvasBlob=null;if(canvasURL){URL.revokeObjectURL(canvasURL);canvasURL=null}
 const node=document.getElementById("poster-preview");if(!node)return;
 try{
 const bg=await asImage("assets/poster-background-v7.webp");
 if(id!==generation||!node.isConnected)return;
 const c=document.createElement("canvas");c.width=900;c.height=1420;const g=c.getContext("2d");
 g.drawImage(bg,0,0,900,1420);
 // The new artwork includes the sponsor marks, headline, and event credits.
 // Draw variable fields only in its spare space, without covering the artwork.
 g.textAlign="left";g.fillStyle="#006953";
 fit(g,p.nick,315,41,22);g.fillText(p.nick,445,477,315);
 g.beginPath();if(g.roundRect)g.roundRect(77,618,746,213,26);else g.rect(77,618,746,213);g.fillStyle="#f9fff4e8";g.fill();g.strokeStyle="#70bba6";g.lineWidth=2;g.stroke();
 g.fillStyle="#075840";g.font="700 33px system-ui, PingFang SC, Microsoft YaHei, sans-serif";g.fillText(`已打卡 ${p.count} / 7 站`,108,675,472);
 g.font="650 29px system-ui, PingFang SC, Microsoft YaHei, sans-serif";g.fillText(`绿岛能量 ${fmt(p.score)}`,108,722,472);
 g.fillStyle="#216359";fit(g,tier(p.count),472,23,17);g.fillText(tier(p.count),108,769,472);
 g.font="500 21px system-ui, sans-serif";g.fillText(localDate(p.time),108,804,472);
 if(shareQR){drawGreenIslandQR(g,shareQR,620,630,171);g.textAlign="center";g.font="600 17px system-ui, PingFang SC, Microsoft YaHei, sans-serif";g.fillText("扫码登岛",705,819);}
 const blob=await new Promise(res=>c.toBlob(res,"image/png"));if(!blob)throw Error();
 if(id!==generation||!node.isConnected)return;canvasBlob=blob;canvasURL=URL.createObjectURL(blob);
 if(!currentHistorical&&pendingPoster===p){pendingPoster=null;track("poster_generated")}
 node.innerHTML=`<button class="photo-open" data-action="poster-full" style="padding:0;background:none" aria-label="放大海报"><img src="${canvasURL}" alt="${safe(p.nick)}的绿岛体验馆海报，已打卡 ${p.count} 站"></button>`;
 }catch{if(node.isConnected)node.innerHTML='<p style="color:#fff">海报暂未绘制成功，请点击重新生成。</p>'}
}
function startPoster(){if(!count()){toast("先完成任意一站打卡，即可生成海报");return}currentHistorical=null;lastPoster=snapshot();pendingPoster=lastPoster;state.posters.unshift(lastPoster);state.posters=state.posters.slice(0,12);save();posterReturn=location.hash||"#map";go("#poster")}
async function copy(s){try{await navigator.clipboard.writeText(s);toast("已复制")}catch{open("长按复制",`<p class="bodycopy">${safe(s)}</p>`)}}
document.addEventListener("click",async e=>{
 const b=e.target.closest("[data-go],[data-action]");if(!b||b.disabled)return;
 if(b.dataset.go){if(route()[0]==="checkin" && busy){toast("正在处理照片，请稍候");return} if(b.dataset.go!=="#poster")currentHistorical=null;go(b.dataset.go);return}
 const a=b.dataset.action,[p,s]=route();
 if(a==="close"){if(dialog.open)dialog.close();return}
 if(a.startsWith("station-")){const i=+a.slice(8);if(locked(i)){open("站点尚未解锁",'<p class="bodycopy">考察团正在奔赴该点位，敬请期待。</p><p class="note">这是审核版的未解锁状态演示，可在「我的」的审核说明恢复全部站点。</p>');return}go(`#station/${i}`);return}
 if(a.startsWith("art-")&&s){open("本站场景插画",img(s.asset,s.short)+"<p class='note'>此图为审核样稿插画，非活动现场实拍。</p>");return}
 if(a==="rules"){open("绿岛打卡规则",'<p class="bodycopy">每站完成照片打卡得 100 绿岛能量，七站各计一次。打卡一站起可生成海报，称号随站数提升，七站集齐获得「绿岛王者 · 零碳先锋」。</p><p class="notice">默认开放七站。活动只统计匿名打卡与海报生成，不上传照片。</p>');return}
 if(a==="sample"&&p==="checkin"&&drafts.length<5&&!busy){const src=artURL(s.asset);if(drafts.includes(src)){toast("示例插画已添加");return}drafts.push(src);updateDraft();return}
 if(a.startsWith("remove-")&&p==="checkin"){drafts.splice(+a.slice(7),1);updateDraft();return}
 if(a.startsWith("draftpic-")||a.startsWith("recordpic-")){const isDraft=a.startsWith("draftpic");const photos=isDraft?drafts:await getPhotos(s.id);const src=photos[Number(a.split("-")[1])];if(src)open("打卡照片",`<img src="${safe(src)}" alt="打卡照片预览">`);return}
 if(a==="submit"&&p==="checkin"&&s&&!busy&&!state.records[s.id]&&drafts.length){
  busy=true;updateDraft();
  try{await setPhotos(s.id,[...drafts]);const at=Date.now();state.records[s.id]={time:at,photos:Array(drafts.length).fill(true)};save();track("checkin",s.id);drafts=[];draftID=0;go(`#result/${s.id}`)}catch{toast("当前浏览器无法保存照片，请打开系统浏览器重试")}finally{busy=false;updateDraft()}return;
 }
 if(a==="poster"){startPoster();return}
 if(a==="regen"){lastPoster=currentHistorical||snapshot();if(!currentHistorical){pendingPoster=lastPoster;state.posters.unshift(lastPoster);state.posters=state.posters.slice(0,12);save()}render();return}
 if(a.startsWith("past-")){const prev=state.posters[+a.slice(5)];if(prev){currentHistorical=prev;posterReturn="#history";go("#poster")}return}
 if(a==="poster-full"&&canvasURL){open("海报预览",`<img src="${canvasURL}" alt="绿岛打卡海报"><p class="note">长按图片可尝试保存到相册。</p>`);return}
 if(a==="save-poster"){if(!canvasBlob){toast("正在生成海报，请稍候");return}const el=document.createElement("a");el.href=canvasURL;el.download="绿岛-生态观察打卡海报.png";document.body.append(el);el.click();el.remove();toast("已发起保存，微信内也可长按海报");return}
 if(a==="copy-share"){await copy(`#生态文明谱新篇# #开放自贸港# 我是网络生态观察员，打卡自贸港绿岛！ ${origin}`);return}
 if(a==="nick"){open("编辑观察员昵称",`<form id="nickname"><label class="form-field">昵称<input maxlength="16" name="nick" required value="${safe(state.nick)}" autocomplete="off"></label><button class="btn primary full">保存昵称</button></form>`);return}
 if(a==="demo-info"){open("审核说明",`<p class="bodycopy">照片、昵称和个人记录保存在当前浏览器。运营后台只记录匿名浏览器标识、打卡站点、日期与海报生成行为。真实微信步数尚未开放。</p><p class="note">默认七站全部开放。打开下方开关后，可体验后 3 站未解锁的状态（已打卡站点不受影响）。</p>${action(state.showLocks?"恢复全部站点开放":"演示未解锁站点","toggle-locks","soft")}`);return}
 if(a==="toggle-locks"){state.showLocks=!state.showLocks;save();render();toast(state.showLocks?"已开启站点解锁状态演示":"已恢复全部站点开放");return}
});
document.addEventListener("submit",e=>{const f=e.target;
 if(f.id==="nickname"){e.preventDefault();const n=new FormData(f).get("nick").trim();if(!n){toast("请输入昵称");return}state.nick=n.slice(0,16);save();render();toast("昵称已更新")}
});
render();
