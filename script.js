"Add a team member":"A’zo qo‘shish",
"They get an invitation to join your studio.":"Ularga studiyaga qo‘shilish taklifi yuboriladi.",
"Full name":"Ism va familiya","Role":"Lavozim","Status":"Holat","Workload, %":"Yuklama, %",
"Cancel":"Bekor qilish","Save":"Saqlash","Close":"Yopish",
"Member added":"A’zo qo‘shildi","They are added to the local member list in this demo.":"Ular mahalliy a’zolar ro‘yxatiga qo‘shiladi (demo).",
"Demo: no money is sent. This only simulates the payment flow.":"Demo: pul yuborilmaydi. Bu faqat to‘lov simulyatsiyasi.","Simulate payment":"To‘lovni simulyatsiya qilish","Demo: payment simulated — no money was sent":"Demo: to‘lov simulyatsiya qilindi — pul yuborilmadi",
"Set up two-factor sign-in":"Ikki bosqichli kirishni sozlash","Enter the 6-digit code from your authenticator app. Demo: any 6 digits will do.":"Autentifikator ilovasidagi 6 xonali kodni kiriting. Demo: har qanday 6 raqam bo‘ladi.","Six-digit code":"Olti xonali kod","Enter a 6-digit code":"6 xonali kodni kiriting",
"Two-factor enabled":"Ikki bosqichli kirish yoqildi","Two-factor disabled":"Ikki bosqichli kirish o‘chirildi",
"Backup complete":"Zaxira nusxa yaratildi","Backup failed":"Zaxira nusxasini yaratib bo‘lmadi",
"Time must be between 8:00 and 18:00":"Vaqt 8:00 va 18:00 oralig‘ida bo‘lishi kerak","Events run from 8:00 to 18:00.":"Tadbirlar 8:00 dan 18:00 gacha.",
"Create a project":"Loyiha yaratish","Create project":"Loyiha yaratish","It appears in Projects and the sprint timeline.":"U loyihalar va sprint jadvalida ko‘rinadi.",
"Client":"Mijoz","Due date":"Muddat","Progress, %":"Bajarilish, %",
"Add a calendar event":"Tadbir qo‘shish","It appears in the weekly schedule.":"U haftalik jadvalda ko‘rinadi.",
"Title":"Nomi","Day":"Kun","Start time":"Boshlanish","Duration, hours":"Davomiylik, soat","Place":"Joy",
"The amount is added to this month’s profit.":"Summa shu oy foydasiga qo‘shiladi.","Amount, $":"Summa, $","Record deal":"Bitimni saqlash",
"Change the name and email shown in the workspace.":"Ish maydonida ko‘rinadigan ism va emailni o‘zgartiring.","Email":"Email",
"Send $8.4K to 24 teammates for Sprint 24?":"Sprint 24 uchun 24 hamkasbga $8.4K yuborilsinmi?","Pay now":"To‘lash","Payment sent to 24 teammates":"24 hamkasbga to‘lov yuborildi",
"It is posted to Recent activity.":"U so‘nggi faollikka joylanadi.","Publish":"E’lon qilish","Announcement published":"E’lon joylandi",
"Mark all read":"Hammasini o‘qilgan qilish","All notifications are read":"Barcha bildirishnomalar o‘qildi",
"Message to":"Xabar:","Write a note to your teammate.":"Hamkasbingizga xabar yuboring.","Team member":"A’zo","Designer":"Dizayner",
"Report downloaded":"Hisobot yuklab olindi","Last backup just now":"Oxirgi zaxira hozir",
"Active people":"Faol odamlar","24 online right now":"hozir 24 kishi onlayn","Open deals":"Ochiq bitimlar","worth $4.9M in pipeline":"voronkada $4.9M","Revenue this month":"Bu oy daromadi","vs $44.7K last month":"o‘tgan oydagi $44.7K ga nisbatan","System uptime":"Tizim ish vaqti","last 30 days · all regions":"oxirgi 30 kun · barcha hududlar",
"Up":"O‘sish","Down":"Pasayish","Everything that happened recently":"Yaqinda bo‘lgan hamma narsa",
"Pin or collapse sidebar":"Yon panelni mahkamlash yoki yig‘ish","Message to your team":"Jamoangizga xabar","Search people or roles":"Odam yoki lavozim qidirish","Write a reply":"Javob yozish",
"docs":"hujjatlar","images":"rasmlar","video":"video","visitors":"tashrifchi",
"Contract draft ready for review":"Shartnoma loyihasi ko‘rib chiqishga tayyor","Sprint 24 release notes":"Sprint 24 reliz eslatmalari","New brand illustrations":"Yangi brend illyustratsiyalari","Campaign performance":"Kampaniya samaradorligi","Roadmap update":"Yo‘l xaritasi yangilandi","Weekly metrics export":"Haftalik metrikalar eksporti",
"Hi Code XR team,":"Salom, Code XR jamoasi,","The contract draft for the branding project is attached. Please review the scope and timeline sections and let us know if anything needs adjusting.":"Brending loyihasi bo‘yicha shartnoma loyihasi ilova qilindi. Iltimos, ish hajmi va muddatlar bo‘limlarini ko‘rib chiqing va biror narsani tuzatish kerak bo‘lsa, bizga xabar bering.","Best regards,":"Hurmat bilan,","Anna from Nordlicht":"Nordlichtdan Anna",
"Release notes are ready.":"Reliz eslatmalari tayyor.","Three launches are queued for Thursday. Everything passed QA; I only need your sign-off on the Pulse build.":"Uchta ishga tushirish payshanbaga rejalashtirilgan. Hammasi QA’dan o‘tdi; menga faqat Pulse buildini tasdiqlashingiz kerak.",
"The final illustration set is in the Media library.":"Yakuniy illyustratsiyalar to‘plami Media kutubxonasida.","I exported light and dark variants. Tell me if the glass reflections need to be softer.":"Yorug‘ va qorong‘i variantlarni eksport qildim. Shisha akslari yumshoqroq bo‘lishi kerak bo‘lsa, ayting.",
"The Orbit campaign reached 91% of its goal.":"Orbit kampaniyasi maqsadining 91%iga yetdi.","Full numbers are in Analytics under Sources.":"To‘liq raqamlar «Analitika» bo‘limidagi manbalarda.",
"I moved the Atlas milestone by one week.":"Atlas bosqichini bir haftaga surdim.","Details are in Projects → Sprint timeline.":"Tafsilotlar «Loyihalar» → sprint taymlaynida.",
"The weekly metrics export is attached.":"Haftalik metrikalar eksporti ilova qilindi.","Conversion improved by 0.6 points.":"Konversiya 0,6 punktga yaxshilandi."
}
};
function months(s){return s.split(', ').map(function(p){var m=/^([A-Z][a-z]{2}) (\$[\d.]+K)$/.exec(p);return m?tCore(m[1])+' '+m[2]:p}).join(', ')}
var DYN=[
 function(s,l){var m=/^([A-Z][a-z]+), ([A-Z][a-z]+) (\d{1,2}) · (\d+) things? need your attention$/.exec(s);if(!m)return;var i=MON.indexOf(m[2]);if(i<0)return;var d=+m[3],n=+m[4];return l=='ru'?tCore(m[1])+', '+d+' '+MRUG[i]+' · '+n+' '+ruPlural(n,'дело требует','дела требуют','дел требуют')+' внимания':tCore(m[1])+', '+d+'-'+MUZ[i].toLowerCase()+' · '+n+' ta ish e’tiboringizni kutmoqda'},
 function(s,l){var m=/^([A-Z][a-z]+) (\d{4}) · (\d+) (event|events)$/.exec(s);if(!m)return;var i=MON.indexOf(m[1]);if(i<0)return;var n=+m[3];return l=='ru'?MRU[i]+' '+m[2]+' · '+n+' '+ruPlural(n,'событие','события','событий'):MUZ[i]+' '+m[2]+' · '+n+' ta tadbir'},
 function(s,l){var m=/^(\d+) (event|events)$/.exec(s);if(!m)return;var n=+m[1];return l=='ru'?n+' '+ruPlural(n,'событие','события','событий'):n+' ta tadbir'},
 function(s,l){var m=/^([A-Z][a-z]+) (\d{4})$/.exec(s);if(!m)return;var i=MON.indexOf(m[1]);if(i<0)return;return (l=='ru'?MRU:MUZ)[i]+' '+m[2]},
 function(s,l){var m=/^([A-Z][a-z]{2}) (\d{1,2}) – ([A-Z][a-z]{2}) (\d{1,2})$/.exec(s);return m&&tCore(m[1])+' '+m[2]+' – '+tCore(m[3])+' '+m[4]},
 function(s,l){var m=/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (\d{1,2}:\d{2}(?: [AP]M)?)$/.exec(s);return m&&tCore(m[1])+' '+m[2]},
 function(s,l){var m=/^\$([\d.]+)K profit from (\d+) deals in the last (3|6|12) months$/.exec(s);if(!m)return;var mo=+m[3],p='$'+m[1]+'K';return l=='ru'?p+' прибыли от '+m[2]+' сделок за '+(mo==3?'3 месяца':mo==6?'6 месяцев':'12 месяцев'):p+' foyda, oxirgi '+mo+' oyda '+m[2]+' bitimdan'},
 function(s,l){var m=/^Last backup (\d+) (min|hour|hours|day|days) ago$/.exec(s);if(!m)return;var n=+m[1],u=m[2];if(l=='ru')return 'Последняя копия '+n+' '+(u=='min'?'мин':u=='day'||u=='days'?(n==1?'день':'дн'):'ч')+' назад';return 'Oxirgi zaxira '+n+' '+(u=='min'?'daqiqa':u=='day'||u=='days'?'kun':'soat')+' oldin'},
 function(s,l){var m=/^(\d+) unread$/.exec(s);return m&&m[1]+(l=='ru'?' непрочитанных':' ta o‘qilmagan')},
 function(s,l){var m=/^(.*) · (\d+) tasks$/.exec(s);return m&&tCore(m[1])+' · '+m[2]+(l=='ru'?' задач':' ta vazifa')},
 function(s,l){var m=/^Due (.+)$/.exec(s);return m&&(l=='ru'?'Срок: ':'Muddat: ')+tCore(m[1])},
 function(s,l){var m=/^(.*) — done$/.exec(s);return m&&tCore(m[1])+(l=='ru'?' — выполнено':' — bajarildi')},
 function(s,l){var m=/^Message sent to (.+)$/.exec(s);return m&&(l=='ru'?'Сообщение отправлено: ':'Xabar yuborildi: ')+m[1]},
 function(s,l){var m=/^Opening (.+)’s profile$/.exec(s);return m&&(l=='ru'?'Открываем профиль: ':'Profil ochilmoqda: ')+m[1]},
 function(s,l){var m=/^No results for “(.+)”$/.exec(s);return m&&(l=='ru'?'Ничего не найдено по запросу «'+m[1]+'»':'“'+m[1]+'” bo‘yicha hech narsa topilmadi')},
 function(s,l){var m=/^Bar chart of monthly profit and cost\. (.+)\. Profit: (.+)\. Cost: (.+)\.$/.exec(s);if(!m)return;var w=l=='ru'?['Прибыль: ','Затраты: ']:['Foyda: ','Xarajat: '];return tCore('Bar chart of monthly profit and cost')+'. '+tCore(m[1])+'. '+w[0]+months(m[2])+'. '+w[1]+months(m[3])+'.'},
 function(s,l){var m=/^Bar chart of events per day: (.+)$/.exec(s);return m&&tCore('Bar chart of events per day')+': '+m[1].split(', ').map(function(p){return tCore(p)}).join(', ')},
 function(s,l){var m=/^(.+): week (\d+) to week (\d+)$/.exec(s);return m&&m[1]+(l=='ru'?': недели '+m[2]+'–'+m[3]:': '+m[2]+'–'+m[3]+'-hafta')},
 function(s,l){var m=/^Status: (.+)$/.exec(s);return m&&(l=='ru'?'Статус: ':'Holat: ')+tCore(m[1])},
 function(s,l){var m=/^(.+): ([^,]+), ((?:\d{1,2}:\d{2})|Yesterday|Mon|Tue|Wed|Thu|Fri|Sat|Sun)(, unread)?$/.exec(s);return m&&m[1]+': '+m[2]+', '+tCore(m[3])+(m[4]?(l=='ru'?', не прочитано':', o‘qilmagan'):'')},
 function(s,l){var m=/^(\d+)% of views$/.exec(s);return m&&m[1]+(l=='ru'?'% просмотров':'% ko‘rishlar')},
 function(s,l){var m=/^Profit (\$[\d.]+K)$/.exec(s);return m&&(l=='ru'?'Прибыль ':'Foyda ')+m[1]},
 function(s,l){var m=/^Cost (\$[\d.]+K)$/.exec(s);return m&&(l=='ru'?'Затраты ':'Xarajat ')+m[1]},
 function(s,l){var m=/^([A-Z][a-z]{2}) (\d{1,2})$/.exec(s);return m&&tCore(m[1])+' '+m[2]},
 function(s,l){var m=/^([A-Z][a-z]+) (\d{1,2})$/.exec(s);return m&&tCore(m[1])+' '+m[2]},
 function(s,l){var m=/^([\d.]+ (?:MB|GB)) · (docs|images|video)$/.exec(s);return m&&m[1]+' · '+tCore(m[2])},
 function(s,l){var m=/^([A-Z][a-z]{2}) (\d{1,2}:\d{2})$/.exec(s);return m&&tCore(m[1])+' '+m[2]},
 function(s,l){var m=/^([A-Z][a-z]+) page$/.exec(s);return m&&tCore(m[1])+(l=='ru'?' — страница':' sahifasi')},
 function(s,l){var m=/^(.+?) · ((?:\d{1,2}:\d{2})|Yesterday|Mon|Tue|Wed|Thu|Fri|Sat|Sun)$/.exec(s);return m&&tCore(m[1])+' · '+tCore(m[2])},
 function(s,l){var m=/^(\d+)m (\d+)s$/.exec(s);return m&&(l=='ru'?m[1]+' мин '+m[2]+' с':m[1]+' daq '+m[2]+' s')},
 function(s,l){var m=/^W([1-8])$/.exec(s);return m&&(l=='ru'?'Н':'H')+m[1]}
];
function tCore(s){
 if(lang=='en')return s;
 var d=LB[lang],v=d&&d[s],i;
 if(v!=null)return v;
 for(i=0;i<DYN.length;i++){v=DYN[i](s,lang);if(v)return v}
 return s;
}
var ORIG=new WeakMap(),AORIG=new WeakMap();
function tText(n){
 if(!ORIG.has(n))ORIG.set(n,n.nodeValue);
 var s=ORIG.get(n)||'',a=(s.match(/^\s*/)||[''])[0],b=(s.match(/\s*$/)||[''])[0],core=s.slice(a.length,s.length-b.length);
 return a+tCore(core)+b;
}
function tAttr(el,at){
 var m=AORIG.get(el),cur=el.getAttribute(at),r;
 if(!m){m={};AORIG.set(el,m)}
 r=m[at];
 if(!r||cur!==r.out)r=m[at]={src:cur,out:null};
 r.out=r.src==null?null:tCore(r.src);
 return r.out;
}
function langWalk(root){
 root=root||document.body;
 var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),n;
 while((n=w.nextNode())){
  var p=n.parentNode;
  if(!p||p.nodeType!=1||!n.nodeValue||!n.nodeValue.trim())continue;
  if(p.closest('script,style,noscript,textarea,#htitle'))continue;
  var v=tText(n);
  if(v!==n.nodeValue)n.nodeValue=v;
 }
 var els=[];
 if(root.nodeType==1)els.push(root);
 if(root.querySelectorAll)els=els.concat([].slice.call(root.querySelectorAll('[placeholder],[aria-label]')));
 els.forEach(function(el){
  ['placeholder','aria-label'].forEach(function(a){
   if(!el.hasAttribute(a))return;
   var v=tAttr(el,a);
   if(v!=null&&v!==el.getAttribute(a))el.setAttribute(a,v);
  });
 });
}
function applyLang(light){
 document.documentElement.setAttribute('lang',lang);
 var vw0=document.body.dataset.view||'dashboard';
 /* the markup ships in English, so on an English page the walk below would
    rewrite every node with the same text: skip it and keep boot cheap */
 if(light&&lang=='en'){document.title=vw0=='dashboard'?BASE_TITLE:(V[vw0]?V[vw0][0]:'')+' · Glassy Dashboard';return}
 var ht=document.getElementById('htitle');if(ht)ht.innerHTML=HT[lang];
 langWalk(document.body);
 if($('#days'))dashUpd();
 $$('#v-activity text.wl').forEach(function(t){var i=+t.dataset.i;t.textContent=wdShort(i)})
 var vw=document.body.dataset.view||'dashboard';
 document.title=vw=='dashboard'?tCore(BASE_TITLE):(V[vw]?tCore(V[vw][0]):'')+' · '+tCore('Glassy Dashboard');
}
function setLang(l){
 if(l!='en'&&l!='ru'&&l!='uz')return;
 lang=l;try{localStorage.setItem(LKEY,l)}catch(e){}
 applyLang();
 reSched();dateUpd();
 toast({en:'English',ru:'Русский',uz:'Oʻzbek'}[l]);
}
var ic=function(n){return '<svg class="i" aria-hidden="true" focusable="false"><use href="#'+n+'"/></svg>'};
function pill(){var n=$('#nav .nav.on'),p=$('.npill');if(!n||!p)return;p.style.height=n.offsetHeight+'px';p.style.transform='translateY('+n.offsetTop+'px)';p.style.opacity=1}
addEventListener('load',function(){var it=$('#intro');if(reduce){it.classList.add('done');pill();return}setTimeout(function(){it.classList.add('go');setTimeout(function(){it.classList.add('done');pill()},2100)},1700)});
addEventListener('resize',pill);
/* navigation model */
var V={dashboard:['Good afternoon, Code XR','Sunday, November 8 · 7 things need your attention','home'],analytics:['Analytics','Traffic, sources and performance.','pie'],projects:['Projects','All your active work in one place.','folder'],team:['Team','People in your studio.','users'],schedule:['Schedule','Upcoming events this week.','cal'],media:['Media','Assets and recordings.','video'],inbox:['Inbox','Messages waiting for you.','msg'],activity:['Activity','Everything that happened recently.','bolt'],settings:['Settings','Manage your preferences.','gear']};
var secs=[['',['dashboard','analytics','projects','team','schedule']],['WORKSPACE',['media','inbox','activity']],['SYSTEM',['settings']]];
var badge={inbox:3};
$('#nav').innerHTML='<i class="npill"></i>'+secs.map(function(s){return (s[0]?'<div class="sec">'+s[0]+'</div>':'')+s[1].map(function(k){return '<a class="nav" href="#'+k+'" data-go="'+k+'">'+ic(V[k][2])+'<span class="nm">'+k[0].toUpperCase()+k.slice(1)+'</span>'+(badge[k]?'<span class="cnt">'+badge[k]+'<span class="sr-only"> unread</span></span>':'')+'</a>'}).join('')}).join('');
/* stats */
var S=[['users','Active people',128,'','+12%',0,'24 online right now','M0 28 10 24 20 26 32 16 44 20 58 10 70 14 82 8 96 4'],['brief','Open deals',49,'','+8%',0,'worth $4.9M in pipeline','M0 26 14 22 26 24 40 14 54 18 70 8 82 12 96 6'],['dollar','Revenue this month',42500,'$','-5%',1,'vs $44.7K last month','M0 6 12 10 24 8 36 16 48 14 60 22 72 20 84 28 96 26'],['db','System uptime',99.96,'%','+0.4%',0,'last 30 days · all regions','M0 20 14 14 26 18 40 10 54 12 70 6 82 8 96 4']];
$('#stats').innerHTML=S.map(function(s,i){return '<article class="stat glass rv '+['sc','rot','zoom','sc'][i]+(s[5]?' r':'')+'" style="--d:'+i*.09+'s"><div class="t"><span class="ib">'+ic(s[0])+'</span><span class="dl'+(s[5]?' neg':'')+'">'+ic(s[5]?'down':'up')+'<span class="sr-only">'+(s[5]?'Down ':'Up ')+'</span>'+s[4].replace('-','')+'</span></div><strong data-count="'+s[2]+'" data-pre="'+(s[3]=='$'?'$':'')+'" data-suf="'+(s[3]=='%'?'%':'')+'">'+s[2]+'</strong><div class="l"><div><b>'+s[1]+'</b><small>'+s[6]+'</small></div><svg class="sk" aria-hidden="true" viewBox="0 0 96 34" preserveAspectRatio="none"><path d="'+s[7]+'"/></svg></div></article>'}).join('');
var Q=[['check','Review requests','6 waiting'],['dollar','Pay the team','$8.4K due'],['mega','New announcement','1 scheduled'],['head','Answer support','4 open'],['dload','Download a report','6 ready'],['arch','Back up now','Last 8 h ago']];
$('#qas').innerHTML=Q.map(function(q,i){return '<button class="qa glass rv '+(i%3==2?'sr':i%3==0?'sl':'sc')+'" style="--d:'+(i%3)*.08+'s" data-t="'+q[1]+'" data-qa="'+q[0]+'"><span class="ib">'+ic(q[0])+'</span><span><b>'+q[1]+'</b><small>'+q[2]+'</small></span></button>'}).join('');
/* calendar */
var D=['M','T','W','T','F','S','S'],DW=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
function wdShort(i){return lang=='en'?D[i]:tCore(DW[i]).slice(0,2)}
function drewDays(sel){var wd=wkDates();$('#days').innerHTML=wd.map(function(d,i){var on=i===(sel==null?0:sel);return '<button'+(on?' class="on" aria-pressed="true"':' aria-pressed="false"')+' aria-label="'+DAYL[dayOff(d)]+', '+MON[d.getMonth()]+' '+d.getDate()+'">'+wdShort(i)+'<b>'+d.getDate()+'</b></button>'}).join('')}
function evs(i){selDay=i;var d=addD(WEEK,i),n=EVT[i].length;
 say($('#dayn'),WDL[i]);say($('#daynum'),(d.getDate()<10?'0':'')+d.getDate());say($('#daymeta'),MON[d.getMonth()]+' '+d.getFullYear()+' · '+n+' '+(n==1?'event':'events'));
 $('#evs').innerHTML=EVT[i].map(function(e){return '<div class="ev"><small>'+fmtT(e[0])+'</small><i style="--col:'+e[4]+'"></i><div><b>'+esc(e[2])+'</b><small>'+ic('pin')+esc(e[3])+'</small></div></div>'}).join('');langWalk($('#evs'))}
$('#days').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;selDay=$$('#days button').indexOf(b);dashUpd()});
/* revenue chart */
function revenuePeriods(year, quarterDeals, halfYearDeals) {
  function lastMonths(count, deals) {
    return [year[0].slice(-count), year[1].slice(-count), year[2].slice(-count), deals];
  }
  return {3: lastMonths(3, quarterDeals), 6: lastMonths(6, halfYearDeals), 12: year};
}
var R = revenuePeriods([
  [24,28,26,30,32,34,36,38,40,42,44,36],
  [14,16,15,19,18,22,20,26,24,28,27,30],
  ['Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov'],
  590
], 142, 266);
function chart(m){var d=R[m],n=d[0].length,w=560/n,g='';[0,15,30,45,60].forEach(function(v){var y=210-v*3;g+='<line x1="50" x2="620" y1="'+y+'" y2="'+y+'"/><text x="0" y="'+(y+3)+'">'+v+'K</text>'});
 d[0].forEach(function(p,i){var x=58+i*w,bw=Math.min(w*.3,26),c=d[1][i];g+='<rect style="--n:'+i+'" x="'+(x+w*.1)+'" y="'+(210-p*3)+'" width="'+bw+'" height="'+p*3+'" rx="6" fill="url(#gp)"><title>Profit $'+p+'K</title></rect><rect style="--n:'+i+'" x="'+(x+w*.1+bw+4)+'" y="'+(210-c*3)+'" width="'+bw+'" height="'+c*3+'" rx="6" fill="#2a1612"><title>Cost $'+c+'K</title></rect><text x="'+(x+w*.1+bw)+'" y="232" text-anchor="middle">'+d[2][i]+'</text>'});
 $('#chart').innerHTML='<defs><linearGradient id="gp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f27a62"/><stop offset="1" stop-color="#e5483b"/></linearGradient></defs>'+g;var tot=d[0].reduce(function(sum,profit){return sum+Math.round(profit*1000)},0)/1000,deals=d[3]||0,sub='$'+tot+'K profit from '+deals+' deals in the last '+m+' months';say($('#rsub'),sub);$('#chart').setAttribute('aria-label','Bar chart of monthly profit and cost. '+sub+'. Profit: '+d[2].map(function(x,i){return x+' $'+d[0][i]+'K'}).join(', ')+'. Cost: '+d[2].map(function(x,i){return x+' $'+d[1][i]+'K'}).join(', ')+'.');langWalk($('#rev'))}
chart(6);
function tab(b){var t=$('#tabs'),bar=$('.bar',t);bar.style.left=b.offsetLeft+'px';bar.style.width=b.offsetWidth+'px'}
$('#tabs').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;$$('#tabs button').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true');tab(b);chart(b.dataset.m);replay('#chart rect','transform','scaleY(0)')});
/* donut */
var C=[['Website',109.3,'#e5483b'],['Referrals',53,'#8a5a44'],['Social',48.1,'#f0a04b'],['Partners',26.4,'#c9a27e']],tot=236.8,off=0,dh='';
C.forEach(function(c){var L=c[1]/tot*439.8;dh+='<circle data-n="'+c[0]+'" data-v="$'+c[1]+'K" data-l="'+L+'" cx="80" cy="80" r="70" stroke="'+c[2]+'" stroke-dasharray="0 440" stroke-dashoffset="'+(-off)+'" stroke-linecap="butt"/>';off+=L});
$('#donut').innerHTML='<circle cx="80" cy="80" r="70" stroke="rgba(255,255,255,.35)" style="stroke-width:18;fill:none"/>'+dh;
$('#lg').innerHTML=C.map(function(c){return '<span><i style="background:'+c[2]+'"></i>'+c[0]+'<b>$'+c[1]+'K</b></span>'}).join('');
function dset(on){$$('#donut circle[data-l]').forEach(function(c){var L=+c.dataset.l;c.style.strokeDasharray=on?(L-2)+' 440':'0 440'})}
$('#donut').addEventListener('mouseover',function(e){var c=e.target.closest('circle[data-n]');if(c){$('#dvv').textContent=c.dataset.v;$('#dlab').textContent=c.dataset.n;langWalk($('#dlab'))}});
$('#donut').addEventListener('mouseleave',function(){$('#dvv').textContent='$236.8K';$('#dlab').textContent='revenue';langWalk($('#dlab'))});
/* activity + secondary views */
var AV=['avatar-1.jpg','avatar-2.jpg','avatar-3.jpg','avatar-4.jpg','avatar-5.jpg','avatar-6.jpg'];
$$('img[data-av]').forEach(function(i){i.src=AV[+i.dataset.av]});
function ph(i,sz,alt){return '<span class="av ph"'+(sz?' style="width:'+sz+'px;height:'+sz+'px"':'')+'><img alt="'+(alt||'')+'" src="'+AV[i]+'"></span>'}
var M=[['Aziza Karimova','Design lead','online',0,82],['Nodira Saidova','Product manager','online',1,64],['Timur Rakhimov','Engineering','busy',2,91],['Sanjar Ismoilov','Backend developer','away',3,47],['Laylo Usmonova','Marketing','online',4,58],['Bekzod Aliyev','Data analyst','offline',5,35]];
function rows(a){return a.map(function(r){return '<div class="row">'+(typeof r[2]=='number'?ph(r[2],32):'')+r[0]+'<span>'+r[1]+'</span></div>'}).join('')}
var A=[['Aurora website shipped','2h ago',0],['New client: Nordlicht','5h ago',2],['Invoice #2041 paid','Yesterday',4],['Design review completed','2d ago',1]];
$('#act').innerHTML=rows(A);
$$('.ringw img[data-av]').forEach(function(i){i.alt=M[+i.dataset.av][0]});
function cd(w,a,inner,d,id,par){var st=(d?'--d:'+d+'s;':'')+(par?'--s:'+par+';':'');return '<article class="pn glass '+w+' rv '+a+'"'+(st?' style="'+st+'"':'')+(par?' data-par':'')+(id?' id="'+id+'"':'')+'>'+inner+'</article>'}
function hd(t,s,r){return '<div class="hd"><div><h2>'+t+'</h2><p class="sub">'+s+'</p></div>'+(r||'')+'</div>'}
function sg(items,act,on,label){var L={pf:'Filter projects by status',mf:'Filter media by type',af:'Filter activity by type',tr:'Traffic period'};return '<div class="seg" role="group" aria-label="'+(label||L[act]||'Options')+'">'+items.map(function(x,i){return '<button data-act="'+act+'" data-f="'+x[0]+'"'+(i==(on||0)?' class="on" aria-pressed="true"':' aria-pressed="false"')+'>'+x[1]+'</button>'}).join('')+'</div>'}
function sm(p){var d='M'+p[0][0]+' '+p[0][1];for(var i=1;i<p.length;i++){var a=p[i-1],b=p[i],mx=(a[0]+b[0])/2;d+=' C'+mx+' '+a[1]+' '+mx+' '+b[1]+' '+b[0]+' '+b[1]}return d}
