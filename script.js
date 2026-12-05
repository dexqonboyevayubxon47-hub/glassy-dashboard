(function(){
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return[].slice.call((c||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,stage=$('#stage');
function rmOn(){return reduce||document.body.classList.contains('rm')}
var BASE_TITLE=document.title;
/* ---- dates, time format and saved state ---- */
var TFK='cx.tf',S2K='cx.2fa',BKK='cx.backup.v2';
var MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
var MON3=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var MRU=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
var MRUG=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
var MUZ=['Yanvar','Fevral','Mart','Aprel','May','Iyun','Iyul','Avgust','Sentabr','Oktabr','Noyabr','Dekabr'];
var DAYL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
var WDL=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
var NOW=new Date(),WEEK=wkStart(NOW),HR=10,SV='w',selDay=dayOff(NOW),SCHED_STAMP='';
var TF='24',SEC2F=0,BKTS=0;
try{var _tf=localStorage.getItem(TFK);if(_tf=='12'||_tf=='24')TF=_tf;if(localStorage.getItem(S2K)=='1')SEC2F=1;var _bk=JSON.parse(localStorage.getItem(BKK)||'null');if(_bk&&_bk.t)BKTS=+_bk.t}catch(e){}
function pad(n){return (n<10?'0':'')+n}
function ruPlural(n,a,b,c){var m=n%100,k=n%10;if(m>10&&m<20)return c;if(k==1)return a;if(k>1&&k<5)return b;return c}
function mon(i,full){if(lang=='ru')return full?MRU[i]:tCore(MON3[i]);if(lang=='uz')return full?MUZ[i]:tCore(MON3[i]);return full?MON[i]:MON3[i]}
function wdAbbr(i){return lang=='en'?DW[i]:tCore(DW[i]).slice(0,2)}
function fmtT(off){var h=Math.floor(8+off),m=Math.round((off-(h-8))*60);if(m>=60){m=0;h++}if(TF=='12')return (h%12||12)+':'+pad(m)+' '+(h<12?'AM':'PM');return pad(h)+':'+pad(m)}
function fmtHour(h){if(TF=='12')return (h%12||12)+(h<12?' AM':' PM');return h+':00'}
function dayOff(d){return (d.getDay()+6)%7}
function wkStart(d){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-dayOff(d));return x}
function addD(d,n){return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n)}
function isSame(a,b){return a.getFullYear()==b.getFullYear()&&a.getMonth()==b.getMonth()&&a.getDate()==b.getDate()}
function wkDates(){var a=[],i;for(i=0;i<7;i++)a.push(addD(WEEK,i));return a}
function evWord(n){if(lang=='ru')return n+' '+ruPlural(n,'событие','события','событий');if(lang=='uz')return n+' ta tadbir';return n+' '+(n==1?'event':'events')}
function attnEN(){var n=MG.filter(function(m){return m[4]}).length+EVT[dayOff(NOW)].length;return n+' thing'+(n==1?'':'s')+' need'+(n==1?'s':'')+' your attention'}
function bkW(){if(!BKTS)return 'Last backup 8 hours ago';var m=Math.floor((Date.now()-BKTS)/60000);if(m<1)return 'Last backup just now';if(m<60)return 'Last backup '+m+' min ago';var h=Math.floor(m/60);if(h<24)return 'Last backup '+h+' hour'+(h==1?'':'s')+' ago';var d=Math.floor(h/24);return 'Last backup '+d+' day'+(d==1?'':'s')+' ago'}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function say(el,en){if(!el)return;var n=el.firstChild;if(!n||n.nodeType!=3){el.textContent=en;n=el.firstChild}ORIG.set(n,en);n.nodeValue=lang=='en'?en:tCore(en)}
function dateUpd(){if((document.body.dataset.view||'dashboard')!='dashboard')return;say($('#sub'),WDL[dayOff(NOW)]+', '+MON[NOW.getMonth()]+' '+NOW.getDate()+' · '+attnEN())}
function dashUpd(){if(!$('#days'))return;drewDays(selDay);evs(selDay)}
function menuName(k){return k[0].toUpperCase()+k.slice(1)}
/* language */
var LKEY='cx.lang',lang='en';
try{var _lang=localStorage.getItem(LKEY);if(_lang=='ru'||_lang=='uz')lang=_lang}catch(e){}
var HT={en:'Your studio is on a <em>roll</em> this week',ru:'Ваша студия на <em>подъёме</em> на этой неделе',uz:'Studiyangiz bu hafta <em>yuqori sur’atda</em>'};
var LB={
ru:{
"Dashboard":"Дашборд","Analytics":"Аналитика","Projects":"Проекты","Team":"Команда","Schedule":"Расписание","Media":"Медиа","Inbox":"Входящие","Activity":"Активность","Settings":"Настройки",
"MAIN":"ГЛАВНОЕ","WORKSPACE":"РАБОЧЕЕ ПРОСТРАНСТВО","SYSTEM":"СИСТЕМА",
"Skip to main content":"Перейти к содержимому","Sidebar":"Боковая панель","Main":"Главное","Glass workspace":"Стеклянное пространство",
"Ask or search…":"Спросите или ищите…","Search":"Поиск","Pin sidebar":"Закрепить панель","Collapse":"Свернуть","Notifications":"Уведомления","new":"новых","unread":"непрочитанных","Menu":"Меню",
"Good afternoon, Code XR":"Добрый день, Code XR","Sunday, November 8 · 7 things need your attention":"Воскресенье, 8 ноября · 7 дел требуют внимания","Activity log":"Журнал активности","Invite a member":"Пригласить участника",
"Sprint 24 · 4 teammates online":"Спринт 24 · 4 коллеги онлайн","68% of the sprint is shipped and three launches are ready to go live.":"68% спринта сдано, и три запуска готовы к выходу.",
"projects live":"проектов в работе","due today":"срок сегодня","on time":"в срок","shipped":"выполнено","View sprint":"Открыть спринт","Add member":"Добавить участника",
"Review requests":"Проверить заявки","Pay the team":"Выплатить команде","New announcement":"Новое объявление","Answer support":"Ответить поддержке","Download a report":"Скачать отчёт",
"6 waiting":"6 в ожидании","$8.4K due":"$8.4K к оплате","1 scheduled":"1 запланировано","4 open":"4 открыто","6 ready":"6 готово","Last 8 h ago":"Последние 8 ч назад",
"Monday":"Понедельник","Tuesday":"Вторник","Wednesday":"Среда","Thursday":"Четверг","Friday":"Пятница","Saturday":"Суббота","Sunday":"Воскресенье",
"November 2026 · 0 events":"Ноябрь 2026 · 0 событий","November 2026 · 1 event":"Ноябрь 2026 · 1 событие","November 2026 · 2 events":"Ноябрь 2026 · 2 события",
"Choose a day":"Выберите день","Next":"Далее",
"Revenue":"Выручка","$166K profit from 266 deals in the last 6 months":"$166K прибыли от 266 сделок за 6 месяцев","$136K profit from 142 deals in the last 3 months":"$136K прибыли от 142 сделок за 3 месяца","$410K profit from 590 deals in the last 12 months":"$410K прибыли от 590 сделок за 12 месяцев",
"Revenue period":"Период выручки","3 months":"3 месяца","6 months":"6 месяцев","12 months":"12 месяцев","Record a deal":"Добавить сделку","Profit":"Прибыль","Cost":"Затраты",
"Bar chart of monthly profit and cost":"Столбчатая диаграмма прибыли и затрат",
"Revenue by channel":"Выручка по каналам","Last 6 months · point at a slice":"Последние 6 месяцев · наведите на сектор","revenue":"выручка",
"Website":"Сайт","Referrals":"Рекомендации","Social":"Соцсети","Partners":"Партнёры",
"Recent activity":"Последняя активность","Latest updates across your projects":"Последние обновления ваших проектов",
"Quick message":"Быстрое сообщение","Send a note to your team":"Отправьте заметку команде","Write a message…":"Напишите сообщение…","Send":"Отправить",
"Privacy · Terms · Support":"Конфиденциальность · Условия · Поддержка",
"Traffic, sources and performance.":"Трафик, источники и эффективность.","All your active work in one place.":"Вся активная работа в одном месте.","People in your studio.":"Люди вашей студии.","Upcoming events this week.":"Предстоящие события на этой неделе.","Assets and recordings.":"Ассеты и записи.","Messages waiting for you.":"Сообщения, ожидающие вас.","Everything that happened recently.":"Всё, что произошло недавно.","Manage your preferences.":"Управление настройками.",
"Visitors":"Посетители","Conversion":"Конверсия","Avg. session":"Ср. сессия","Bounce rate":"Отказы",
"12.4K new this week":"12.4K новых за неделю","vs 4.2% last month":"против 4.2% в прошлом месяце","across all devices":"по всем устройствам","lower is better":"чем ниже, тем лучше",
"Traffic overview":"Обзор трафика","Visitors over time":"Посетители по времени","7 days":"7 дней","30 days":"30 дней","90 days":"90 дней","Traffic period":"Период трафика",
"Traffic sources":"Источники трафика","Where visitors come from":"Откуда приходят посетители","Direct":"Прямые","Referral":"Переходы",
"Top pages":"Топ страниц","Most visited this month":"Самые посещаемые в этом месяце","Top pages this month":"Топ страниц за месяц","Page":"Страница","Views":"Просмотры","Share":"Доля","Trend":"Тренд",
"Conversion funnel":"Воронка конверсии","From visit to paid plan":"От визита до платного плана","Visited":"Посетили","Signed up":"Зарегистрировались","Started trial":"Начали триал","Paid":"Оплатили",
"All":"Все","Active":"Активный","In review":"На проверке","Done":"Готово","Planning":"Планирование","Filter projects by status":"Фильтр проектов по статусу",
"New project":"Новый проект","Sprint timeline":"Таймлайн спринта","Next 8 weeks":"Следующие 8 недель",
"Members":"Участники","Online now":"Сейчас онлайн","Avg. workload":"Ср. нагрузка","across 4 teams":"в 4 командах","75% of the studio":"75% студии","healthy range":"здоровый диапазон",
"Workload":"Нагрузка","Message":"Сообщение","Profile":"Профиль","Search people or roles…":"Искать людей или роли…",
"online":"онлайн","busy":"занят","away":"отошёл","offline":"оффлайн",
"Design lead":"Дизайн-лид","Product manager":"Продакт-менеджер","Engineering":"Разработка","Backend developer":"Бэкенд-разработчик","Marketing":"Маркетинг","Data analyst":"Аналитик данных",
"This week":"На этой неделе","November 9 – 15":"9 – 15 ноября","Week":"Неделя","Month":"Месяц","Schedule view":"Вид расписания",
"Upcoming":"Предстоящие","Next on your calendar":"Далее в календаре","Add event":"Добавить событие","Weekly schedule (scrolls horizontally)":"Недельное расписание (прокручивается)",
"Storage":"Хранилище","340 GB of 500 GB used":"340 GB из 500 GB занято","Images":"Изображения","Video":"Видео","Docs":"Документы","Filter media by type":"Фильтр медиа по типу",
"Write a reply…":"Напишите ответ…","Reply sent":"Ответ отправлен","Deploys":"Деплои","Comments":"Комментарии","Billing":"Оплата","Filter activity by type":"Фильтр активности по типу",
"TODAY":"СЕГОДНЯ","YESTERDAY":"ВЧЕРА","EARLIER":"РАНЕЕ","Events per day":"События по дням",
"Studio plan":"Тариф Studio","Edit profile":"Редактировать профиль","Profile saved":"Профиль сохранён",
"Appearance":"Оформление","Customize the glass workspace":"Настройте стеклянное пространство","Glass blur":"Размытие стекла","Strength of the frosted glass":"Сила матового стекла",
"Background tone":"Тон фона","Darkness of the overlay on the room photo":"Затемнение поверх фото комнаты","Warm":"Тёплый","Soft":"Мягкий","Dim":"Тёмный",
"Reduce motion":"Меньше анимации","Turns off animations":"Отключает анимации","Choose what reaches you":"Выберите, что вам приходит",
"Email digest":"Дайджест на почту","Weekly summary every Monday":"Недельная сводка каждый понедельник","Push notifications":"Пуш-уведомления","Deals, mentions and deadlines":"Сделки, упоминания и дедлайны",
"Two-factor sign-in":"Двухфакторный вход","Extra protection for your account":"Дополнительная защита аккаунта",
"Workspace":"Рабочее пространство","Language and region":"Язык и регион","Language":"Язык","Interface language":"Язык интерфейса","Time format":"Формат времени","Clock style":"Стиль часов","24-hour":"24-часовой","12-hour":"12-часовой",
"Data backup":"Резервная копия","Last backup 8 hours ago":"Последняя копия 8 часов назад","Back up now":"Создать копию",
"Enabled":"Включено","Disabled":"Отключено","Invitation sent":"Приглашение отправлено","You have 2 new notifications":"У вас 2 новых уведомления","New deal recorded":"Новая сделка записана","Message sent":"Сообщение отправлено","Backup started":"Копирование началось","New project created":"Проект создан","Event created":"Событие создано",
"Aurora website shipped":"Сайт Aurora сдан","New client: Nordlicht":"Новый клиент: Nordlicht","Invoice #2041 paid":"Счёт #2041 оплачен","Design review completed":"Дизайн-ревью завершено",
"2h ago":"2 ч назад","5h ago":"5 ч назад","Yesterday":"Вчера","2d ago":"2 дн назад","4h ago":"4 ч назад",
"Mon":"Пн","Tue":"Вт","Wed":"Ср","Thu":"Чт","Fri":"Пт","Sat":"Сб","Sun":"Вс",
"Managers’ weekly sync":"Еженедельная встреча менеджеров","Breakthrough Brainstorm":"Брейншторм прорыва","Client call":"Звонок клиенту","Sprint planning":"Планирование спринта","Design critique":"Разбор дизайна","Demo day":"Демо-день","Day off":"Выходной","Workshop":"Воркшоп","Backlog review":"Разбор бэклога","1:1 with Aziza":"1:1 с Азизой","Standup":"Стендап",
"Room Aurora":"Aurora","Design lab":"Дизайн-лаборатория","Main hall":"Главный зал","Remote":"Удалённо","Home":"Дом",
"Aurora website deployed to production":"Сайт Aurora задеплоен в продакшн","Timur commented on Atlas Dashboard":"Тимур прокомментировал Atlas Dashboard","Invoice #2041 paid by Nordlicht":"Счёт #2041 оплачен Nordlicht","Pulse app build 24.3 passed QA":"Сборка Pulse 24.3 прошла QA","Aziza shared the new brand illustrations":"Азиза поделилась новыми иллюстрациями бренда","Subscription renewed for 24 seats":"Подписка продлена на 24 места",
"Glassy Dashboard":"Glassy Dashboard","Glassy Dashboard – Studio Workspace for Projects and Team":"Glassy Dashboard – студийное рабочее пространство для проектов и команды",
"Jan":"Янв","Feb":"Фев","Mar":"Мар","Apr":"Апр","May":"Май","Jun":"Июн","Jul":"Июл","Aug":"Авг","Sep":"Сен","Oct":"Окт","Nov":"Ноя","Dec":"Дек",
"Monday, November 9":"Понедельник, 9 ноября","Tuesday, November 10":"Вторник, 10 ноября","Wednesday, November 11":"Среда, 11 ноября","Thursday, November 12":"Четверг, 12 ноября","Friday, November 13":"Пятница, 13 ноября","Saturday, November 14":"Суббота, 14 ноября","Sunday, November 15":"Воскресенье, 15 ноября",
"Bar chart of events per day":"Столбчатая диаграмма событий по дням",
"Line chart of website visitors over the selected period. Point at the chart to see daily values.":"Линейный график посетителей сайта за выбранный период. Наведите на график, чтобы увидеть значения по дням.",
"Add a team member":"Добавить участника",
"They get an invitation to join your studio.":"Они получат приглашение в вашу студию.",
"Full name":"Имя и фамилия","Role":"Роль","Status":"Статус","Workload, %":"Нагрузка, %",
"Cancel":"Отмена","Save":"Сохранить","Close":"Закрыть",
"Member added":"Участник добавлен","They are added to the local member list in this demo.":"Они добавлены в локальный список участников (демо).",
"Demo: no money is sent. This only simulates the payment flow.":"Демо: деньги не отправляются. Это лишь имитация платежа.","Simulate payment":"Симулировать платёж","Demo: payment simulated — no money was sent":"Демо: платёж сымитирован — деньги не отправлены",
"Set up two-factor sign-in":"Настройка двухфакторного входа","Enter the 6-digit code from your authenticator app. Demo: any 6 digits will do.":"Введите 6-значный код из приложения-аутентификатора. Демо: подойдут любые 6 цифр.","Six-digit code":"Шестизначный код","Enter a 6-digit code":"Введите 6-значный код",
"Two-factor enabled":"Двухфакторный вход включён","Two-factor disabled":"Двухфакторный вход отключён",
"Backup complete":"Копия создана","Backup failed":"Копию создать не удалось",
"Time must be between 8:00 and 18:00":"Время должно быть между 8:00 и 18:00","Events run from 8:00 to 18:00.":"События проходят с 8:00 до 18:00.",
"Create a project":"Создать проект","Create project":"Создать проект","It appears in Projects and the sprint timeline.":"Он появится в проектах и таймлайне спринта.",
"Client":"Клиент","Due date":"Срок","Progress, %":"Прогресс, %",
"Add a calendar event":"Добавить событие","It appears in the weekly schedule.":"Оно появится в недельном расписании.",
"Title":"Название","Day":"День","Start time":"Начало","Duration, hours":"Длительность, ч","Place":"Место",
"The amount is added to this month’s profit.":"Сумма добавится к прибыли этого месяца.","Amount, $":"Сумма, $","Record deal":"Записать сделку",
"Change the name and email shown in the workspace.":"Измените имя и почту рабочего пространства.","Email":"Эл. почта",
"Send $8.4K to 24 teammates for Sprint 24?":"Отправить $8.4K 24 коллегам за спринт 24?","Pay now":"Оплатить","Payment sent to 24 teammates":"Выплата отправлена 24 коллегам",
"It is posted to Recent activity.":"Оно появится в последней активности.","Publish":"Опубликовать","Announcement published":"Объявление опубликовано",
"Mark all read":"Прочитать все","All notifications are read":"Все уведомления прочитаны",
"Message to":"Сообщение для","Write a note to your teammate.":"Отправьте сообщение коллеге.","Team member":"Участник","Designer":"Дизайнер",
"Report downloaded":"Отчёт скачан","Last backup just now":"Последняя копия только что",
"Active people":"Активные люди","24 online right now":"24 сейчас онлайн","Open deals":"Открытые сделки","worth $4.9M in pipeline":"на $4.9M в воронке","Revenue this month":"Выручка за месяц","vs $44.7K last month":"против $44.7K в прошлом месяце","System uptime":"Аптайм системы","last 30 days · all regions":"последние 30 дней · все регионы",
"Up":"Рост","Down":"Снижение","Everything that happened recently":"Всё, что произошло недавно",
"Pin or collapse sidebar":"Закрепить или свернуть панель","Message to your team":"Сообщение команде","Search people or roles":"Поиск людей или ролей","Write a reply":"Написать ответ",
"docs":"документы","images":"изображения","video":"видео","visitors":"посетителей",
"Contract draft ready for review":"Черновик договора готов к проверке","Sprint 24 release notes":"Заметки о релизе Sprint 24","New brand illustrations":"Новые иллюстрации бренда","Campaign performance":"Результаты кампании","Roadmap update":"Обновление роадмапа","Weekly metrics export":"Недельный экспорт метрик",
"Hi Code XR team,":"Здравствуйте, команда Code XR,","The contract draft for the branding project is attached. Please review the scope and timeline sections and let us know if anything needs adjusting.":"К проекту по брендингу приложен черновик договора. Проверьте разделы об объёме работ и сроках и сообщите, если что-то нужно поправить.","Best regards,":"С уважением,","Anna from Nordlicht":"Анна из Nordlicht",
"Release notes are ready.":"Заметки о релизе готовы.","Three launches are queued for Thursday. Everything passed QA; I only need your sign-off on the Pulse build.":"Три релиза запланированы на четверг. Всё прошло QA, мне нужно только ваше согласование сборки Pulse.",
"The final illustration set is in the Media library.":"Финальный набор иллюстраций — в медиатеке.","I exported light and dark variants. Tell me if the glass reflections need to be softer.":"Я экспортировала светлый и тёмный варианты. Скажите, если блики на стекле стоит сделать мягче.",
"The Orbit campaign reached 91% of its goal.":"Кампания Orbit достигла 91% цели.","Full numbers are in Analytics under Sources.":"Полные цифры — в «Аналитике», в разделе источников.",
"I moved the Atlas milestone by one week.":"Я сдвинула веху Atlas на неделю.","Details are in Projects → Sprint timeline.":"Подробности — в «Проектах» → таймлайн спринта.",
"The weekly metrics export is attached.":"Недельный экспорт метрик приложен.","Conversion improved by 0.6 points.":"Конверсия выросла на 0,6 пункта."
},
uz:{
"Dashboard":"Boshqaruv paneli","Analytics":"Tahlil","Projects":"Loyihalar","Team":"Jamoa","Schedule":"Jadval","Media":"Media","Inbox":"Xabarlar","Activity":"Faollik","Settings":"Sozlamalar",
"MAIN":"ASOSIY","WORKSPACE":"ISH MAYDONI","SYSTEM":"TIZIM",
"Skip to main content":"Asosiy kontentga o‘tish","Sidebar":"Yon panel","Main":"Asosiy","Glass workspace":"Shisha ish maydoni",
"Ask or search…":"So‘rang yoki qidiring…","Search":"Qidiruv","Pin sidebar":"Panelni mahkamlash","Collapse":"Yig‘ish","Notifications":"Bildirishnomalar","new":"yangi","unread":"o‘qilmagan","Menu":"Menyu",
"Good afternoon, Code XR":"Xayrli kun, Code XR","Sunday, November 8 · 7 things need your attention":"Yakshanba, 8-noyabr · 7 ta ish e’tiboringizni kutmoqda","Activity log":"Faollik jurnali","Invite a member":"A’zo taklif qilish",
"Sprint 24 · 4 teammates online":"Sprint 24 · 4 hamkasb onlayn","68% of the sprint is shipped and three launches are ready to go live.":"Sprinning 68% topshirildi, uchta taqdimot esa ishga tushishga tayyor.",
"projects live":"loyiha faol","due today":"bugun muddatli","on time":"o‘z vaqtida","shipped":"topshirildi","View sprint":"Sprinterni ko‘rish","Add member":"A’zo qo‘shish",
"Review requests":"So‘rovlarni ko‘rib chiqish","Pay the team":"Jamoaga to‘lov qilish","New announcement":"Yangi e’lon","Answer support":"Qo‘llab-quvvatlashga javob","Download a report":"Hisobotni yuklab olish",
"6 waiting":"6 ta kutmoqda","$8.4K due":"$8.4K to‘lanadi","1 scheduled":"1 ta rejalashtirilgan","4 open":"4 ta ochiq","6 ready":"6 ta tayyor","Last 8 h ago":"Oxirgi 8 soat oldin",
"Monday":"Dushanba","Tuesday":"Seshanba","Wednesday":"Chorshanba","Thursday":"Payshanba","Friday":"Juma","Saturday":"Shanba","Sunday":"Yakshanba",
"November 2026 · 0 events":"Noyabr 2026 · 0 ta tadbir","November 2026 · 1 event":"Noyabr 2026 · 1 ta tadbir","November 2026 · 2 events":"Noyabr 2026 · 2 ta tadbir",
"Choose a day":"Kunni tanlang","Next":"Keyingi",
"Revenue":"Daromad","$166K profit from 266 deals in the last 6 months":"$166K foyda, oxirgi 6 oyda 266 bitimdan","$136K profit from 142 deals in the last 3 months":"$136K foyda, oxirgi 3 oyda 142 bitimdan","$410K profit from 590 deals in the last 12 months":"$410K foyda, oxirgi 12 oyda 590 bitimdan",
"Revenue period":"Daromad davri","3 months":"3 oy","6 months":"6 oy","12 months":"12 oy","Record a deal":"Bitim qo‘shish","Profit":"Foyda","Cost":"Xarajat",
"Bar chart of monthly profit and cost":"Oylik foyda va xarajat ustunli diagrammasi",
"Revenue by channel":"Kanallar bo‘yicha daromad","Last 6 months · point at a slice":"Oxirgi 6 oy · sektorga sichqonchani olib boring","revenue":"daromad",
"Website":"Veb-sayt","Referrals":"Tavsiyalar","Social":"Ijtimoiy tarmoqlar","Partners":"Hamkorlar",
"Recent activity":"So‘nggi faollik","Latest updates across your projects":"Loyihalaringizdagi so‘nggi yangilanishlar",
"Quick message":"Tezkor xabar","Send a note to your team":"Jamoangizga xabar yuboring","Write a message…":"Xabar yozing…","Send":"Yuborish",
"Privacy · Terms · Support":"Maxfiylik · Shartlar · Yordam",
"Traffic, sources and performance.":"Trafik, manbalar va samaradorlik.","All your active work in one place.":"Barcha faol ishlaringiz bir joyda.","People in your studio.":"Studiyangizdagi odamlar.","Upcoming events this week.":"Bu haftadagi tadbirlar.","Assets and recordings.":"Aktivlar va yozuvlar.","Messages waiting for you.":"Sizni kutayotgan xabarlar.","Everything that happened recently.":"Yaqinda bo‘lgan hamma narsa.","Manage your preferences.":"Sozlamalarni boshqaring.",
"Visitors":"Tashrifchilar","Conversion":"Konversiya","Avg. session":"O‘rtacha sessiya","Bounce rate":"Chiqib ketish darajasi",
"12.4K new this week":"12.4K yangi bu hafta","vs 4.2% last month":"o‘tgan oydagi 4.2% ga nisbatan","across all devices":"barcha qurilmalar bo‘ylab","lower is better":"qanchalik past bo‘lsa, shuncha yaxshi",
"Traffic overview":"Trafik sharhi","Visitors over time":"Tashrifchilar dinamikasi","7 days":"7 kun","30 days":"30 kun","90 days":"90 kun","Traffic period":"Trafik davri",
"Traffic sources":"Trafik manbalari","Where visitors come from":"Tashrifchilar qayerdan keladi","Direct":"To‘g‘ridan-to‘g‘ri","Referral":"Yo‘naltirishlar",
"Top pages":"Eng ko‘p ko‘rilgan sahifalar","Most visited this month":"Bu oyda eng ko‘p tashrif","Top pages this month":"Oyning eng ko‘p ko‘rilgan sahifalari","Page":"Sahifa","Views":"Ko‘rishlar","Share":"Ulush","Trend":"Trend",
"Conversion funnel":"Konversiya voronkasi","From visit to paid plan":"Tashrifdan to‘lov rejasigacha","Visited":"Tashrif buyurdi","Signed up":"Ro‘yxatdan o‘tdi","Started trial":"Sinab ko‘rishni boshladi","Paid":"To‘ladi",
"All":"Hammasi","Active":"Faol","In review":"Ko‘rib chiqilmoqda","Done":"Bajarildi","Planning":"Rejalashtirish","Filter projects by status":"Loyihalarni holat bo‘yicha filtrlash",
"New project":"Yangi loyiha","Sprint timeline":"Sprint jadvali","Next 8 weeks":"Keyingi 8 hafta",
"Members":"A’zolar","Online now":"Hozir onlayn","Avg. workload":"O‘rtacha yuklama","across 4 teams":"4 jamoada","75% of the studio":"studiyaning 75%","healthy range":"me’yorida",
"Workload":"Yuklama","Message":"Xabar","Profile":"Profil","Search people or roles…":"Odam yoki lavozim qidiring…",
"online":"onlayn","busy":"band","away":"yo‘q","offline":"oflayn",
"Design lead":"Dizayn rahbari","Product manager":"Mahsulot menejeri","Engineering":"Muhandislik","Backend developer":"Backend dasturchi","Marketing":"Marketing","Data analyst":"Ma’lumot tahlilchisi",
"This week":"Bu hafta","November 9 – 15":"9 – 15 noyabr","Week":"Hafta","Month":"Oy","Schedule view":"Jadval ko‘rinishi",
"Upcoming":"Kelgusi","Next on your calendar":"Kalendaringizda keyingisi","Add event":"Tadbir qo‘shish","Weekly schedule (scrolls horizontally)":"Haftalik jadval (gorizontal aylantiriladi)",
"Storage":"Xotira","340 GB of 500 GB used":"500 GB dan 340 GB band","Images":"Rasmlar","Video":"Video","Docs":"Hujjatlar","Filter media by type":"Medianı turi bo‘yicha filtrlash",
"Write a reply…":"Javob yozing…","Reply sent":"Javob yuborildi","Deploys":"Deploylar","Comments":"Izohlar","Billing":"To‘lovlar","Filter activity by type":"Faollikni turi bo‘yicha filtrlash",
"TODAY":"BUGUN","YESTERDAY":"KECHA","EARLIER":"AVVALROQ","Events per day":"Kunlar bo‘yicha tadbirlar",
"Studio plan":"Studio tarifi","Edit profile":"Profilni tahrirlash","Profile saved":"Profil saqlandi",
"Appearance":"Ko‘rinish","Customize the glass workspace":"Shisha ish maydonini sozlang","Glass blur":"Shisha xiralashishi","Strength of the frosted glass":"Muzli shisha kuchi",
"Background tone":"Fon ohangi","Darkness of the overlay on the room photo":"Xona rasmi ustidagi qoraytirish","Warm":"Iliq","Soft":"Yumshoq","Dim":"Qorong‘i",
"Reduce motion":"Harakatni kamaytirish","Turns off animations":"Animatsiyalarni o‘chiradi","Choose what reaches you":"Sizga nima kelishini tanlang",
"Email digest":"Email dayjesti","Weekly summary every Monday":"Har dushanba haftalik hisobot","Push notifications":"Push bildirishnomalar","Deals, mentions and deadlines":"Bitimlar, eslatmalar va muddatlar",
"Two-factor sign-in":"Ikki bosqichli kirish","Extra protection for your account":"Hisobingiz uchun qo‘shimcha himoya",
"Workspace":"Ish maydoni","Language and region":"Til va hudud","Language":"Til","Interface language":"Interfeys tili","Time format":"Vaqt formati","Clock style":"Soat uslubi","24-hour":"24 soatlik","12-hour":"12 soatlik",
"Data backup":"Zaxira nusxa","Last backup 8 hours ago":"Oxirgi zaxira 8 soat oldin","Back up now":"Hozir zaxiralash",
"Enabled":"Yoqildi","Disabled":"O‘chirildi","Invitation sent":"Taklif yuborildi","You have 2 new notifications":"Sizda 2 ta yangi bildirishnoma","New deal recorded":"Yangi bitim qayd etildi","Message sent":"Xabar yuborildi","Backup started":"Zaxiralash boshlandi","New project created":"Loyiha yaratildi","Event created":"Tadbir yaratildi",
"Aurora website shipped":"Aurora sayti topshirildi","New client: Nordlicht":"Yangi mijoz: Nordlicht","Invoice #2041 paid":"#2041 hisob-faktura to‘landi","Design review completed":"Dizayn muhokamasi yakunlandi",
"2h ago":"2 soat oldin","5h ago":"5 soat oldin","Yesterday":"Kecha","2d ago":"2 kun oldin","4h ago":"4 soat oldin",
"Mon":"Dush","Tue":"Sesh","Wed":"Chor","Thu":"Pay","Fri":"Jum","Sat":"Shan","Sun":"Yak",
"Managers’ weekly sync":"Menejerlarning haftalik uchrashuvi","Breakthrough Brainstorm":"Yangi g‘oyalar shtormi","Client call":"Mijoz bilan qo‘ng‘iroq","Sprint planning":"Sprint rejalashtirish","Design critique":"Dizayn muhokamasi","Demo day":"Demo kun","Day off":"Dam kuni","Workshop":"Vorkshop","Backlog review":"Backlog ko‘rib chiqish","1:1 with Aziza":"Aziza bilan 1:1","Standup":"Standup",
"Room Aurora":"Aurora","Design lab":"Dizayn laboratoriyasi","Main hall":"Asosiy zal","Remote":"Masofadan","Home":"Uy",
"Aurora website deployed to production":"Aurora sayti ishlab chiqarishga joylandi","Timur commented on Atlas Dashboard":"Timur Atlas Dashboard’ga izoh qoldirdi","Invoice #2041 paid by Nordlicht":"#2041 hisob-fakturani Nordlicht to‘ladi","Pulse app build 24.3 passed QA":"Pulse 24.3 yig‘masi QA’dan o‘tdi","Aziza shared the new brand illustrations":"Aziza yangi brend illyustratsiyalarini ulashdi","Subscription renewed for 24 seats":"Obuna 24 o‘rin uchun yangilandi",
"Glassy Dashboard":"Glassy Dashboard","Glassy Dashboard – Studio Workspace for Projects and Team":"Glassy Dashboard – loyihalar va jamoa uchun studiya ish maydoni",
"Jan":"Yan","Feb":"Fev","Mar":"Mar","Apr":"Apr","May":"May","Jun":"Iyn","Jul":"Iyl","Aug":"Avg","Sep":"Sen","Oct":"Okt","Nov":"Noy","Dec":"Dek",
"Monday, November 9":"Dushanba, 9-noyabr","Tuesday, November 10":"Seshanba, 10-noyabr","Wednesday, November 11":"Chorshanba, 11-noyabr","Thursday, November 12":"Payshanba, 12-noyabr","Friday, November 13":"Juma, 13-noyabr","Saturday, November 14":"Shanba, 14-noyabr","Sunday, November 15":"Yakshanba, 15-noyabr",
"Bar chart of events per day":"Kunlar bo‘yicha tadbirlar ustunli diagrammasi",
"Line chart of website visitors over the selected period. Point at the chart to see daily values.":"Veb-sayt tashrifchilarining tanlangan davr uchun chiziqli grafigi. Kunlik qiymatlarni ko‘rish uchun grafikka sichqonchani olib boring.",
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
var R={3:[[38,46,52],[22,25,24],['Sep','Oct','Nov'],142],6:[[20,24,22,28,34,38],[18,22,20,26,28,30],['Jun','Jul','Aug','Sep','Oct','Nov'],266],12:[[24,28,26,30,32,34,36,38,40,42,44,36],[14,16,15,19,18,22,20,26,24,28,27,30],['Dec','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov'],590]};
function chart(m){var d=R[m],n=d[0].length,w=560/n,g='';[0,15,30,45,60].forEach(function(v){var y=210-v*3;g+='<line x1="50" x2="620" y1="'+y+'" y2="'+y+'"/><text x="0" y="'+(y+3)+'">'+v+'K</text>'});
 d[0].forEach(function(p,i){var x=58+i*w,bw=Math.min(w*.3,26),c=d[1][i];g+='<rect style="--n:'+i+'" x="'+(x+w*.1)+'" y="'+(210-p*3)+'" width="'+bw+'" height="'+p*3+'" rx="6" fill="url(#gp)"><title>Profit $'+p+'K</title></rect><rect style="--n:'+i+'" x="'+(x+w*.1+bw+4)+'" y="'+(210-c*3)+'" width="'+bw+'" height="'+c*3+'" rx="6" fill="#2a1612"><title>Cost $'+c+'K</title></rect><text x="'+(x+w*.1+bw)+'" y="232" text-anchor="middle">'+d[2][i]+'</text>'});
 $('#chart').innerHTML='<defs><linearGradient id="gp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f27a62"/><stop offset="1" stop-color="#e5483b"/></linearGradient></defs>'+g;var tot=d[0].reduce(function(a,b){return a+b},0),deals=d[3]||0,sub='$'+tot+'K profit from '+deals+' deals in the last '+m+' months';say($('#rsub'),sub);$('#chart').setAttribute('aria-label','Bar chart of monthly profit and cost. '+sub+'. Profit: '+d[2].map(function(x,i){return x+' $'+d[0][i]+'K'}).join(', ')+'. Cost: '+d[2].map(function(x,i){return x+' $'+d[1][i]+'K'}).join(', ')+'.');langWalk($('#rev'))}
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
function sCard(k,i,an){return '<article class="stat glass rv '+an+(k[4]?' r':'')+'" style="--d:'+i*.09+'s"><div class="t"><span class="ib">'+ic(k[0])+'</span><span class="dl'+(k[4]?' neg':'')+'">'+ic(k[4]?'down':'up')+'<span class="sr-only">'+(k[4]?'Down ':'Up ')+'</span>'+k[3].replace('-','')+'</span></div><strong>'+k[2]+'</strong><div class="l"><div><b>'+k[1]+'</b><small>'+k[6]+'</small></div><svg class="sk" aria-hidden="true" viewBox="0 0 96 34" preserveAspectRatio="none"><path d="M'+k[5]+'"/></svg></div></article>'}
var TR={v:[],p:[]};
function trChart(n){var v=[],i;for(i=0;i<n;i++)v.push(Math.round(38+20*Math.sin(i*.55)+12*Math.sin(i*1.6+1)+i*(36/n)));var pts=v.map(function(y,i){return [40+i*(560/(n-1)),200-y*1.7]});TR.v=v;TR.p=pts;var l=sm(pts),h='';[0,25,50,75,100].forEach(function(g){var y=200-g*1.7;h+='<line x1="40" x2="600" y1="'+y+'" y2="'+y+'"/><text x="0" y="'+(y+3)+'">'+g*.5+'K</text>'});return '<defs><linearGradient id="trg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e5483b" stop-opacity=".38"/><stop offset="1" stop-color="#e5483b" stop-opacity="0"/></linearGradient></defs>'+h+'<path class="fl" d="'+l+' L600 200 L40 200Z" fill="url(#trg)"/><path class="ln" pathLength="1" d="'+l+'"/><g id="trh" style="opacity:0"><line id="trl" y1="10" y2="200"/><circle id="trc" r="6" fill="#fff" stroke="#e5483b" stroke-width="3"/></g>'}
function pAnalytics(){
 var K=[['users','Visitors','48.2K','+14%',0,'0 28 12 24 24 26 36 14 50 18 64 8 80 10 96 3','12.4K new this week'],['dollar','Conversion','4.8%','+0.6%',0,'0 22 14 24 28 16 42 18 56 10 72 12 96 4','vs 4.2% last month'],['clock','Avg. session','3m 42s','+8%',0,'0 26 14 20 28 22 44 12 60 16 76 8 96 6','across all devices'],['pie','Bounce rate','31%','-3%',1,'0 6 14 10 28 8 44 18 60 14 76 24 96 26','lower is better']];
 var an=['sc','rot','zoom','sc'];
 var src=[['Direct',42],['Search',31],['Social',19],['Referral',8]].map(function(s){return '<div style="margin-bottom:14px"><div class="m" style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:600;margin-bottom:6px"><span>'+s[0]+'</span><span>'+s[1]+'%</span></div><div class="bh"><i style="--w:'+s[1]*2+'%"></i></div></div>'}).join('');
 var pg=[['/pricing','12.4K',72,'+18%'],['/features','9.8K',58,'+9%'],['/blog/glass-ui','7.1K',44,'+32%'],['/contact','4.6K',28,'-4%'],['/docs','3.9K',22,'+6%']].map(function(r){return '<div class="tb" role="row"><span role="cell">'+r[0]+'</span><span role="cell">'+r[1]+'</span><div class="bh" role="cell" aria-label="'+r[2]+'% of views"><i style="--w:'+r[2]+'%"></i></div><em role="cell"'+(r[3][0]=='-'?' class="n"':'')+'>'+r[3]+'</em></div>'}).join('');
 var fn=[['Visited','48.2K',100],['Signed up','9.6K',74],['Started trial','3.1K',52],['Paid','2.3K',36]].map(function(f,i){return '<div style="--w:'+f[2]+'%;--n:'+i+'"><span>'+f[0]+'</span><span>'+f[1]+'</span></div>'}).join('');
 return '<div class="g">'+K.map(function(k,i){return sCard(k,i,an[i])}).join('')+'</div><div class="g">'+
  cd('s8','sl',hd('Traffic overview','Visitors over time',sg([['7','7 days'],['15','30 days'],['18','90 days']],'tr',1))+'<div class="cw"><svg class="area" id="trs" viewBox="0 0 620 230" role="img" aria-label="Line chart of website visitors over the selected period. Point at the chart to see daily values.">'+trChart(15)+'</svg><div class="tip" id="trt"></div></div>','','',-10)+
  cd('s4','sr',hd('Traffic sources','Where visitors come from')+src,.1)+'</div><div class="g">'+
  cd('s7','rot',hd('Top pages','Most visited this month')+'<div role="table" aria-label="Top pages this month"><div class="tb h" role="row"><span role="columnheader">Page</span><span role="columnheader">Views</span><span role="columnheader">Share</span><span role="columnheader">Trend</span></div>'+pg+'</div>')+
  cd('s5','zoom',hd('Conversion funnel','From visit to paid plan')+'<div class="fn">'+fn+'</div>',.1)+'</div>'}
var PJ=[['Aurora Website','Nordlicht GmbH','d',100,[0,1,2],'Nov 12',24,'18% 40%','rgba(229,72,59,.5)'],['Nordlicht Branding','Nordlicht GmbH','a',68,[1,4,5],'Dec 02',18,'60% 30%','rgba(240,160,75,.5)'],['Pulse Mobile App','Pulse Labs','r',84,[2,3],'Nov 24',31,'85% 60%','rgba(138,90,68,.5)'],['Atlas Dashboard','Atlas Corp','a',42,[0,3,4],'Dec 18',27,'30% 75%','rgba(229,72,59,.5)'],['Verde Packaging','Verde Foods','p',12,[4,5],'Jan 10',9,'50% 10%','rgba(201,162,126,.5)'],['Orbit Campaign','Orbit Media','r',91,[1,2,5],'Nov 21',15,'72% 40%','rgba(240,160,75,.5)']];
var SL={a:'Active',r:'In review',d:'Done',p:'Planning'};
function pProjects(){var an=['sc','rot','zoom','sl','sc','sr'];
 var cs=PJ.map(function(p,i){return '<article class="pc glass rv '+an[i%an.length]+'" data-s="'+p[2]+'" style="--d:'+(i%3)*.08+'s"><div class="cover" style="--bp:'+p[7]+';--tint:'+p[8]+'"></div><div class="m" style="margin-top:4px"><span class="st '+p[2]+'">'+SL[p[2]]+'</span><span>Due '+p[5]+'</span></div><h2>'+p[0]+'</h2><small>'+p[1]+' · '+p[6]+' tasks</small><div class="bh"><i style="--w:'+p[3]+'%"></i></div><div class="m"><div class="stk">'+p[4].map(function(a){return ph(a,28,M[a][0])}).join('')+'</div><span>'+p[3]+'%</span></div></article>'}).join('');
 var gs=[[0,38],[12,52],[30,40],[22,58],[48,36],[18,30]],gt='<div class="gth"><span></span><div><span>W1</span><span>W2</span><span>W3</span><span>W4</span><span>W5</span><span>W6</span><span>W7</span><span>W8</span></div></div><div class="gt">'+PJ.map(function(p,i){var g=gs[i%gs.length];return '<span>'+p[0]+'</span><div class="gtr" role="img" aria-label="'+p[0]+': week '+(Math.floor(g[0]/12.5)+1)+' to week '+Math.ceil((g[0]+g[1])/12.5)+'"><i style="--l:'+g[0]+'%;--w:'+g[1]+'%;--n:'+i+'"></i></div>'}).join('')+'</div>';
 return '<div class="g"><div class="s12 rv sc" style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center">'+sg([['all','All'],['a','Active'],['r','In review'],['d','Done'],['p','Planning']],'pf')+'<button class="btn dk" data-act="np"><svg class="i" aria-hidden="true" focusable="false"><use href="#plus"/></svg>New project</button></div></div><div class="g">'+cs+'</div><div class="g">'+cd('s12','up',hd('Sprint timeline','Next 8 weeks')+gt)+'</div>'}
function pTeam(){var an=['sc','rot','zoom','sl','sc','sr'];
 var st=[['Members',''+(18+M.length),'across 4 teams'],['Online now','18','75% of the studio'],['Avg. workload','62%','healthy range']].map(function(s,i){return cd('s4',['sl','sc','sr'][i],'<small style="color:var(--mut);font-weight:600">'+s[0]+'</small><div style="font-size:38px;font-weight:600;letter-spacing:-.04em;margin:6px 0 2px">'+s[1]+'</div><small style="color:var(--mut)">'+s[2]+'</small>',i*.08)}).join('');
 var cs=M.map(function(m,i){return '<article class="mc glass rv '+an[i%an.length]+'" data-n="'+(m[0]+' '+m[1]).toLowerCase()+'" style="--d:'+(i%3)*.08+'s"><div class="big">'+ph(m[3])+'<i class="dot '+m[2]+'" role="img" aria-label="Status: '+m[2]+'"></i></div><h2>'+m[0]+'</h2><small>'+m[1]+'</small><div class="l"><span>Workload</span><span>'+m[4]+'%</span></div><div class="bh" style="margin-top:6px"><i style="--w:'+m[4]+'%"></i></div><div class="btns" style="margin-top:12px"><button class="btn" data-act="msg" data-i="'+i+'">Message</button><button class="btn" data-act="prof" data-i="'+i+'">Profile</button></div></article>'}).join('');
 return '<div class="g">'+st+'</div><div class="g"><div class="s12 rv sc"><input class="f" id="tsearch" placeholder="Search people or roles…" aria-label="Search people or roles" style="width:100%;display:block"></div></div><div class="g" id="tgrid">'+cs+'</div>'}
var EVT=[[[1.5,1,'Managers’ weekly sync','Room Aurora','#e5483b'],[4.75,1,'Breakthrough Brainstorm','Design lab','#f0a04b']],[[3.5,1.5,'Client call','Zoom','#e5483b'],[7,1,'Design critique','Design lab','#8a5a44']],[[1.5,1,'Sprint planning','Room Aurora','#f0a04b'],[5,2,'Workshop','Main hall','#c9a27e']],[[2,1,'Backlog review','Room Aurora','#e5483b'],[6,1.5,'1:1 with Aziza','Remote','#8a5a44']],[[1,1,'Standup','Remote','#f0a04b'],[5,2,'Demo day','Main hall','#8a5a44']],[],[[3,1,'Planning','Remote','#f0a04b']]];
function monthCount(){var m=NOW.getMonth(),n=0,i;for(i=0;i<7;i++)if(addD(WEEK,i).getMonth()==m)n+=EVT[i].length;return n}
function monthGrid(){var y=NOW.getFullYear(),m=NOW.getMonth(),first=new Date(y,m,1),start=wkStart(first),cells='',i;
 for(i=0;i<7;i++)cells+='<div class="mh">'+wdAbbr(i)+'</div>';
 var total=Math.ceil((dayOff(first)+new Date(y,m+1,0).getDate())/7)*7;
 for(i=0;i<total;i++){var d=addD(start,i),ev='';
  if(isSame(wkStart(d),WEEK)&&d.getMonth()==m)ev=EVT[dayOff(d)].map(function(e){return '<span class="mev" style="--col:'+e[4]+'">'+fmtT(e[0])+' '+esc(e[2])+'</span>'}).join('');
  cells+='<div class="md'+(d.getMonth()==m?'':' out')+(isSame(d,NOW)?' today':'')+'"><b>'+d.getDate()+'</b>'+ev+'</div>'}
 return '<div class="wkw" tabindex="0" role="region" aria-label="Monthly calendar (scrolls horizontally)"><div class="mv">'+cells+'</div></div>'}
function upList(){var list=[],i,j,e,d;
 for(i=0;i<7;i++)for(j=0;j<EVT[i].length;j++){e=EVT[i][j];d=addD(WEEK,i);var hh=Math.floor(8+e[0]),mm=Math.round((8+e[0]-hh)*60);d=new Date(d.getFullYear(),d.getMonth(),d.getDate(),hh,mm);if(d.getTime()<NOW.getTime())d=new Date(d.getTime()+6048e5);list.push({d:d,e:e})}
 list.sort(function(a,b){return a.d-b.d});
 return list.slice(0,4).map(function(x){return '<div class="ev"><small>'+wdAbbr(dayOff(x.d))+' '+fmtT(x.e[0])+'</small><i style="--col:'+x.e[4]+'"></i><div><b>'+esc(x.e[2])+'</b><small>'+ic('pin')+esc(x.e[3])+'</small></div></div>'}).join('')}
function pSchedule(){var iv=SV=='m',seg=sg([['w','Week'],['m','Month']],'sv',iv?1:0,'Schedule view'),head,body;
 if(iv){var mc=monthCount();head=hd(mon(NOW.getMonth(),1)+' '+NOW.getFullYear(),mc+' '+(mc==1?'event':'events'),seg);body='<div style="margin-top:10px">'+monthGrid()+'</div>'}
 else{var n=0,cols='<div><div class="hc">&nbsp;<b>&nbsp;</b></div>',h;
  for(h=8;h<8+HR;h++)cols+='<div class="tm">'+fmtHour(h)+'</div>';
  cols+='</div>';
  wkDates().forEach(function(d,i){cols+='<div><div class="hc'+(isSame(d,NOW)?' on':'')+'">'+wdAbbr(i)+'<b>'+d.getDate()+'</b></div><div class="dc'+(isSame(d,NOW)?' on':'')+'" style="height:'+(HR*56)+'px">'+EVT[i].map(function(e){return '<button class="ei" data-act="toast" data-t="'+esc(e[2]+' · '+e[3])+'" style="--t:'+e[0]+';--h:'+e[1]+';--col:'+e[4]+';--n:'+(n++)+'"><b>'+esc(e[2])+'</b><small>'+esc(e[3])+'</small></button>'}).join('')+'</div></div>'});
  var e2=addD(WEEK,6),range=tCore(MON3[WEEK.getMonth()])+' '+WEEK.getDate()+' – '+(WEEK.getMonth()==e2.getMonth()?'':tCore(MON3[e2.getMonth()])+' ')+e2.getDate();
  head=hd('This week',range,seg);
  body='<div class="wkw" tabindex="0" role="region" aria-label="Weekly schedule (scrolls horizontally)"><div class="wk">'+cols+'</div></div>'}
 return '<div class="g">'+cd('s8','rot',head+body)+cd('s4','sr',hd('Upcoming','Next on your calendar')+upList()+'<button class="btn dk" style="margin-top:14px;width:100%;justify-content:center" data-act="ae"><svg class="i" aria-hidden="true" focusable="false"><use href="#plus"/></svg>Add event</button>',.12)+'</div>'}
var MT=[['Brand kit.zip','24 MB','docs','file','10% 20%','rgba(229,72,59,.55)'],['Launch teaser.mp4','180 MB','video','play','60% 35%','rgba(138,90,68,.5)'],['Moodboard.fig','12 MB','images','img','30% 70%','rgba(240,160,75,.5)'],['Team photo.jpg','6.4 MB','images','img','85% 15%','rgba(229,72,59,.45)'],['Pitch deck.pdf','18 MB','docs','file','45% 90%','rgba(201,162,126,.5)'],['Interview.mov','410 MB','video','play','20% 45%','rgba(138,90,68,.5)'],['Hero shot.png','8.1 MB','images','img','70% 80%','rgba(240,160,75,.5)'],['Contract.pdf','2.2 MB','docs','file','5% 60%','rgba(229,72,59,.5)']];
function pMedia(){var an=['sc','rot','zoom','sc'];
 return '<div class="g">'+cd('s12','sc',hd('Storage','340 GB of 500 GB used',sg([['all','All'],['images','Images'],['video','Video'],['docs','Docs']],'mf'))+'<div class="bh" style="height:12px"><i style="--w:68%"></i></div>')+'</div><div class="g">'+MT.map(function(m,i){return '<article class="mt glass rv '+an[i%4]+'" data-s="'+m[2]+'" style="--d:'+(i%4)*.07+'s"><div class="th" style="--bp:'+m[4]+';--tint:'+m[5]+'">'+ic(m[3])+'</div><b>'+m[0]+'</b><small>'+m[1]+' · '+m[2]+'</small></article>'}).join('')+'</div>'}
var MG=[[3,'Nordlicht','Contract draft ready for review','10:42',1,['Hi Code XR team,','The contract draft for the branding project is attached. Please review the scope and timeline sections and let us know if anything needs adjusting.','Best regards,<br>Anna from Nordlicht']],[2,'Timur Rakhimov','Sprint 24 release notes','09:15',1,['Release notes are ready.','Three launches are queued for Thursday. Everything passed QA; I only need your sign-off on the Pulse build.']],[0,'Aziza Karimova','New brand illustrations','Yesterday',1,['The final illustration set is in the Media library.','I exported light and dark variants. Tell me if the glass reflections need to be softer.']],[4,'Laylo Usmonova','Campaign performance','Yesterday',0,['The Orbit campaign reached 91% of its goal.','Full numbers are in Analytics under Sources.']],[1,'Nodira Saidova','Roadmap update','Mon',0,['I moved the Atlas milestone by one week.','Details are in Projects → Sprint timeline.']],[5,'Bekzod Aliyev','Weekly metrics export','Mon',0,['The weekly metrics export is attached.','Conversion improved by 0.6 points.']]];
function miLabel(i){var m=MG[i];return m[1]+': '+m[2]+', '+m[3]+(m[4]?', unread':'')}
function mpv(i){var m=MG[i];return '<div class="mp" data-i="'+i+'" style="display:flex;gap:14px;align-items:center;margin-bottom:18px">'+ph(m[0],46)+'<div><h2 style="margin:0;font-size:1.17em">'+esc(m[2])+'</h2><small style="color:var(--mut)">'+esc(m[1])+' · '+esc(m[3])+'</small></div></div><div class="mb">'+m[5].map(function(p){return '<p>'+p+'</p>'}).join('')+'</div><div id="thr">'+(m[6]||[]).map(function(t){return '<div class="bub">'+esc(t)+'</div>'}).join('')+'</div><form id="rf" style="margin-top:18px"><input class="f" id="rin" placeholder="Write a reply…" aria-label="Write a reply" required><button class="btn dk" type="submit">'+ic('send')+'Send</button></form>'}
function pInbox(){return '<div class="g">'+cd('s5','sl',hd('Inbox',MG.filter(function(m){return m[4]}).length+' unread')+'<div class="ml" id="ml">'+MG.map(function(m,i){return '<button class="mi'+(i?'':' on')+(m[4]?'':' rd')+'" data-act="sel" data-i="'+i+'" aria-label="'+miLabel(i)+'"'+(i?'':' aria-current="true"')+'>'+ph(m[0],40)+'<div><b>'+m[1]+'</b><small>'+m[2]+'</small></div><time>'+m[3]+'</time><i class="u"></i></button>'}).join('')+'</div>','','ibl')+cd('s7','sr',mpv(0),.1,'ibp')+'</div>'}
var AC=[['deploys','bolt','Aurora website deployed to production','2h ago',0,'TODAY'],['comments','msg','Timur commented on Atlas Dashboard','4h ago',2,'TODAY'],['billing','dollar','Invoice #2041 paid by Nordlicht','Yesterday',4,'YESTERDAY'],['deploys','bolt','Pulse app build 24.3 passed QA','Yesterday',3,'YESTERDAY'],['comments','msg','Aziza shared the new brand illustrations','Mon',0,'EARLIER'],['billing','dollar','Subscription renewed for 24 seats','Mon',5,'EARLIER']];
function pActivity(){var last='',tl=AC.map(function(a){var h='';if(a[5]!=last){h='<div class="gl" data-s="all">'+a[5]+'</div>';last=a[5]}return h+'<div class="te" data-s="'+a[0]+'"><span class="dc2">'+ic(a[1])+'</span>'+ph(a[4],30)+'<div class="tm">'+a[2]+'</div><span>'+a[3]+'</span></div>'}).join('');
 var v=[30,52,44,68,60,86,40],b=v.map(function(p,i){return '<rect style="--n:'+i+'" x="'+(14+i*46)+'" y="'+(150-p*1.5)+'" width="28" height="'+p*1.5+'" rx="8" fill="url(#ag)"/><text class="wl" data-i="'+i+'" x="'+(28+i*46)+'" y="168" text-anchor="middle">'+wdShort(i)+'</text>'}).join('');
 return '<div class="g">'+cd('s8','sl',hd('Activity','Everything that happened recently',sg([['all','All'],['deploys','Deploys'],['comments','Comments'],['billing','Billing']],'af'))+'<div class="tl" id="tl">'+tl+'</div>')+cd('s4','zoom',hd('This week','Events per day')+'<svg class="chart" role="img" aria-label="Bar chart of events per day: '+['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(function(d,i){return d+' '+v[i]}).join(', ')+'" viewBox="0 0 336 176"><defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f27a62"/><stop offset="1" stop-color="#e5483b"/></linearGradient></defs>'+b+'</svg>',.12,'',-14)+'</div>'}
function tg(k,on,label){return '<button class="tgl" data-act="tg" data-k="'+k+'" aria-pressed="'+(on?'true':'false')+'" aria-label="'+label+'"></button>'}
function pSettings(){
 var s=function(i,t,d,c){return '<div class="set"><span class="ib">'+ic(i)+'</span><div><b>'+t+'</b><small>'+d+'</small></div>'+c+'</div>'};
 return '<div class="g">'+cd('s4','sl','<div class="prof">'+ph(3)+'<h2>Code XR</h2><small>hello@codexr.studio</small><span class="chip">Studio plan</span><button class="btn dk" style="margin-top:12px" data-act="profedit">Edit profile</button></div>')+
  cd('s8','sr',hd('Appearance','Customize the glass workspace')+s('sliders','Glass blur','Strength of the frosted glass','<input type="range" min="4" max="36" value="14" data-act="blur" aria-label="Glass blur">')+s('globe','Background tone','Darkness of the overlay on the room photo','<div class="seg" role="group" aria-label="Background tone"><button data-act="tone" data-v=".2" class="on" aria-pressed="true">Warm</button><button data-act="tone" data-v=".06" aria-pressed="false">Soft</button><button data-act="tone" data-v=".45" aria-pressed="false">Dim</button></div>')+s('bolt','Reduce motion','Turns off animations','<span>'+tg('rm',false,'Reduce motion')+'</span>'),.1)+'</div><div class="g">'+
  cd('s6','rot',hd('Notifications','Choose what reaches you')+s('mail','Email digest','Weekly summary every Monday',tg('em',true,'Email digest'))+s('bell','Push notifications','Deals, mentions and deadlines',tg('pn',true,'Push notifications'))+s('lock','Two-factor sign-in','Extra protection for your account',tg('2f',SEC2F,'Two-factor sign-in')))+
  cd('s6','zoom',hd('Workspace','Language and region')+s('globe','Language','Interface language',sg([['en','English'],['ru','Русский'],['uz','Oʻzbek']],'lang',['en','ru','uz'].indexOf(lang),'Language'))+s('clock','Time format','Clock style',sg([['24','24-hour'],['12','12-hour']],'tf',TF=='12'?1:0,'Time format'))+s('db','Data backup',bkW(),'<button class="btn" data-act="backup">Back up now</button>'),.1)+'</div>'}
var more=$('#more');
var PG={analytics:pAnalytics,projects:pProjects,team:pTeam,schedule:pSchedule,media:pMedia,inbox:pInbox,activity:pActivity,settings:pSettings};
Object.keys(PG).forEach(function(k){var s=document.createElement('section');s.className='view';s.id='v-'+k;s.innerHTML=PG[k]();more.appendChild(s)});
SCHED_STAMP=lang+TF+SV;
function seg(b){$$('button',b.parentNode).forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false')});b.classList.add('on');b.setAttribute('aria-pressed','true')}
function uc(){var n=MG.filter(function(m){return m[4]}).length,c=$('[data-go=inbox] .cnt');if(c){c.firstChild.nodeValue=n;c.hidden=!n}
 var s=$('#ibl .sub');if(s)say(s,n+' unread');
 var b=$('#nbell .cnt');if(b){b.firstChild.nodeValue=n;b.hidden=!n}
 var nb=$('#nbell');if(nb)nb.setAttribute('aria-label',n?'Notifications, '+n+' unread':'Notifications');
 dateUpd()}

more.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b)return;var a=b.dataset.act,v=b.closest('.view');
 if(a=='pf'||a=='mf'||a=='af'){seg(b);var f=b.dataset.f,sel=a=='pf'?'.pc':a=='mf'?'.mt':'.te,.gl';$$(sel,v).forEach(function(el){var ok=f=='all'||el.dataset.s==f;if(el.classList.contains('gl'))ok=true;el.hidden=!ok;if(ok&&el.classList.contains('rv')){el.classList.remove('in');io.unobserve(el);io.observe(el)}})}
 else if(a=='lang'){seg(b);setLang(b.dataset.f)}
 else if(a=='sv'){seg(b);SV=b.dataset.f;reSched()}
 else if(a=='tf'){seg(b);TF=b.dataset.f;try{localStorage.setItem(TFK,TF)}catch(e){}SCHED_STAMP='';reSched();dashUpd();toast(tCore('Time format')+' · '+(TF=='12'?'12-hour':'24-hour'))}
 else if(a=='seg')seg(b);
   else if(a=='tr'){seg(b);trRect=null;$('#trs').innerHTML=trChart(+b.dataset.f);langWalk($('#trs'));replay('#trs .ln','strokeDashoffset','1');replay('#trs .fl','opacity','0')}
 else if(a=='sel'){var i=+b.dataset.i;$$('.mi',v).forEach(function(x){x.classList.remove('on');x.removeAttribute('aria-current')});b.classList.add('on');b.setAttribute('aria-current','true');if(MG[i][4]){MG[i][4]=0;b.classList.add('rd');b.setAttribute('aria-label',miLabel(i));langWalk(b);uc()}var p=$('#ibp');p.style.opacity=0;setTimeout(function(){p.innerHTML=mpv(i);langWalk(p);p.style.opacity=1},180)}
 else if(a=='tg'){var on=b.getAttribute('aria-pressed')!='true',k=b.dataset.k;
  if(k=='2f'&&on){b.setAttribute('aria-pressed','false');openM({title:tx('Set up two-factor sign-in'),desc:tx('Enter the 6-digit code from your authenticator app. Demo: any 6 digits will do.'),submit:tx('save'),fields:[{k:'code',label:tx('Six-digit code'),ph:'123456'}],onSubmit:function(d){if(!/^\d{6}$/.test((d.code||'').replace(/\s/g,''))){toast(tx('Enter a 6-digit code'));return false}SEC2F=1;try{localStorage.setItem(S2K,'1')}catch(e){}b.setAttribute('aria-pressed','true');toast(tx('Two-factor enabled'));return true}});return}
  if(k=='2f'&&!on){SEC2F=0;try{localStorage.setItem(S2K,'0')}catch(e){}}
  b.setAttribute('aria-pressed',on);
  if(k=='rm'){document.body.classList.toggle('rm',on);parUpd()}
  toast(k=='2f'?tx(on?'Two-factor enabled':'Two-factor disabled'):(on?'Enabled':'Disabled'))}
 else if(a=='tone'){seg(b);document.documentElement.style.setProperty('--shade-a',b.dataset.v)}
 else if(a=='toast')toast(b.dataset.t.split(' · ').map(tCore).join(' · '));else act(b)});
more.addEventListener('input',function(e){var t=e.target;if(t.dataset.act=='blur')document.documentElement.style.setProperty('--blur',t.value+'px');if(t.id=='tsearch'){var q=t.value.toLowerCase();$$('#tgrid .mc').forEach(function(c){c.hidden=c.dataset.n.indexOf(q)<0})}});
more.addEventListener('submit',function(e){if(e.target.id!='rf')return;e.preventDefault();var i=$('#rin'),v=i.value.trim();if(!v)return;var cur=$('#ibp [data-i]'),idx=cur?+cur.dataset.i:0,m=MG[idx];if(!m)return;m[6]=m[6]||[];m[6].push(v);saveData();var th=$('#thr');if(th){var d=document.createElement('div');d.className='bub';d.textContent=v;th.appendChild(d)}i.value='';toast('Reply sent')});
var trRaf=0,trRect=null,trX=0;
function trHover(){trRaf=0;var r=trRect||(trRect=$('#trs').getBoundingClientRect()),x=(trX-r.left)/r.width*620,k=0,m=1e9;TR.p.forEach(function(p,i){var d=Math.abs(p[0]-x);if(d<m){m=d;k=i}});var p=TR.p[k];$('#trl').setAttribute('x1',p[0]);$('#trl').setAttribute('x2',p[0]);$('#trc').setAttribute('cx',p[0]);$('#trc').setAttribute('cy',p[1]);$('#trh').style.opacity=1;var t=$('#trt');t.textContent=(TR.v[k]*.5).toFixed(1)+'K '+tCore('visitors');t.style.left=(p[0]/620*100)+'%';t.style.top=(p[1]/230*100)+'%';t.style.opacity=1}
$('#v-analytics').addEventListener('pointermove',function(e){if(!e.target.closest('#trs'))return;trX=e.clientX;if(!trRaf)trRaf=requestAnimationFrame(trHover)},{passive:true});
$('#v-analytics').addEventListener('pointerleave',function(){trRect=null;var h=$('#trh');if(h)h.style.opacity=0;$('#trt').style.opacity=0});

/* restart a CSS transition on freshly rendered elements without hiding the card */
function replay(sel,prop,val){if(rmOn())return;var es=$$(sel);es.forEach(function(e){e.style[prop]=val});requestAnimationFrame(function(){requestAnimationFrame(function(){es.forEach(function(e){e.style[prop]=''})})})}
/* counters */
function count(el){var t=+el.dataset.count,pre=el.dataset.pre||'',suf=el.dataset.suf||'',dec=t%1?2:0,dur=1400,t0=null;function fin(n){el.textContent=pre+n.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf}cancelAnimationFrame(el._raf);if(rmOn()){fin(t);return}el._raf=requestAnimationFrame(function f(ts){t0=t0||ts;var p=Math.min((ts-t0)/dur,1),e=p>=1?1:1-Math.pow(2,-10*p);if(p>=1)fin(t);else el.textContent=pre+(t*e).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf;if(p<1)el._raf=requestAnimationFrame(f)})}
/* reveal (both directions) */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;io.unobserve(el);$$('[data-count]',el).forEach(count);if(el.id=='stats'||el.querySelector('#donut'))dset(1);el.classList.add('in')})},{root:stage,threshold:0,rootMargin:'0px 0px -2% 0px'});
function obs(root){$$('.rv',root).forEach(function(el){el.classList.remove('in');io.unobserve(el);io.observe(el)})}obs(document);
/* views */
function go(v,noScroll,hist){if(!V[v])v='dashboard';$$('.view').forEach(function(s){s.classList.remove('on')});var t=$('#v-'+v);document.body.dataset.view=v;t.classList.add('on');$$('#nav .nav').forEach(function(n){var on=n.dataset.go===v;n.classList.toggle('on',on);if(on)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current')});$('#ttl').textContent=V[v][0];var nm=v[0].toUpperCase()+v.slice(1);if(window.__rt)$('#route').textContent=nm+' page';window.__rt=1;if(v!='dashboard')$('#sub').textContent=V[v][1];stage.scrollTo({top:0,behavior:'auto'});var wasOpen=$('#side').classList.contains('open');$('#side').classList.remove('open');$('#burger').setAttribute('aria-expanded','false');if(wasOpen)$('#burger').focus();if(hist&&location.hash!=='#'+v)history.pushState({view:v},'','#'+v);obs(t);requestAnimationFrame(pill);setTimeout(function(){collectPars();parUpd()},80);if(v=='dashboard'){dashUpd();dateUpd();setTimeout(function(){tab($('#tabs .on'))},50)}else dateUpd();if(v=='schedule')reSched();applyLang(1)}
document.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(b){if(b.tagName=='A')e.preventDefault();go(b.dataset.go,0,1)}});
addEventListener('hashchange',function(){go(location.hash.slice(1))});
$('#burger').onclick=function(){var o=$('#side').classList.toggle('open');this.setAttribute('aria-expanded',o);if(o)setTimeout(function(){$('#nav .nav').focus()},60)};
addEventListener('keydown',function(e){if(e.key=='Escape'&&$('#side').classList.contains('open')){$('#side').classList.remove('open');$('#burger').setAttribute('aria-expanded','false');$('#burger').focus()}});
$('.skip').addEventListener('click',function(e){e.preventDefault();stage.focus()});
$('#col').onclick=function(){var c=document.body.classList.toggle('cl');$('#col .nm').textContent=c?'Pin sidebar':'Collapse';langWalk($('#col'));setTimeout(function(){tab($('#tabs .on'));pill()},620)};
/* toast + actions */
var tm;function toast(m){$('#tt').textContent=m;langWalk($('#toast'));$('#toast').classList.add('on');clearTimeout(tm);tm=setTimeout(function(){$('#toast').classList.remove('on')},2300)}
$('#alog').onclick=function(){go('activity',0,1)};$('#nbell').onclick=function(){fOpen=this;notesDialog()};$('#deal').onclick=function(){fOpen=this;dealDialog()};
$('#qas').addEventListener('click',function(e){var b=e.target.closest('.qa');if(b)qaAct(b.dataset.qa,b)});
$('#form').addEventListener('submit',function(e){e.preventDefault();var v=$("#msgin").value.trim();if(!v)return;var d=document.createElement('div');d.className='row';d.textContent=v;var s=document.createElement('span');s.textContent='just now';d.appendChild(s);$('#log').prepend(d);$("#msgin").value='';toast('Message sent')});
addEventListener('keydown',function(e){if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()=='k'){e.preventDefault();$('#q').focus()}});
$('#q').addEventListener('keydown',function(e){if(e.key!='Enter')return;var q=this.value.toLowerCase().trim(),k=null;if(q)k=Object.keys(V).filter(function(x){return x.indexOf(q)==0||tCore(V[x][0]).toLowerCase().indexOf(q)>=0||tCore(menuName(x)).toLowerCase().indexOf(q)>=0})[0];if(k){go(k,0,1);this.value=''}else toast('No results for “'+this.value+'”')});
/* scroll-linked motion */
var pars=[],smallMq=matchMedia('(max-width:820px)');
/* offsets are measured once per view instead of read back every scroll frame:
   getBoundingClientRect in the scroll handler forced a layout pass each frame */
function collectPars(){
 /* clear the previous set first: after a desktop->phone resize those elements
    would keep their last --p and stay shifted */
 pars.forEach(function(e){e._t=null;e._c=null;e.style.setProperty('--p',0)});
 pars=smallMq.matches?[]:$$('[data-par]').filter(function(e){return e.offsetParent!==null});
 var st=stage.scrollTop,sr=stage.getBoundingClientRect();
 pars.forEach(function(e){var r=e.getBoundingClientRect();e._o=r.top-sr.top+st;e._h=r.height})
}
function parUpd(){if(!pars.length||rmOn()){pars.forEach(function(e){e._t=null;e._c=null;e.style.setProperty('--p',0)});return}var st=stage.scrollTop,vh=stage.clientHeight;pars.forEach(function(e){var o=e._o,h=e._h;if(o+h<st-120||o>st+vh+120)return;e._t=Math.max(-1,Math.min(1,(o+h/2-(st+vh/2))/vh));if(e._c==null)e._c=e._t});if(!parRaf)parRaf=requestAnimationFrame(parTick)}
var parRaf=0;
function parTick(){parRaf=0;var live=0;pars.forEach(function(e){if(e._t==null)return;var c=e._c==null?e._t:e._c;c+=(e._t-c)*.3;if(Math.abs(e._t-c)>.0015)live=1;else c=e._t;e._c=c;e.style.setProperty('--p',c.toFixed(4))});if(live)parRaf=requestAnimationFrame(parTick)}
var tk=0,pmRaf=0,pmX=0,pmY=0,pmEl=null,pmRect=null,syLast=-1,hsLast=null;
var roomEl=document.querySelector('.room'),topEl=document.querySelector('.top');
/* the scroll vars go on the two elements that read them: written to :root they
   invalidate the style of every node in the page, which cost ~10ms a frame on a phone */
function onScroll(){if(tk)return;tk=1;requestAnimationFrame(function(){var y=stage.scrollTop;
 /* the photo shifts -.02px per scrolled px, so 4px steps are invisible and skip most style work */
 if(roomEl){var q=y-y%4;if(q!==syLast){roomEl.style.setProperty('--sy',q);syLast=q}}
 /* phones hide the header fade (translate/opacity reset in @media 820px): no write needed */
 if(topEl&&!smallMq.matches){var hs=Math.min(y/260,1).toFixed(3);if(hs!==hsLast){topEl.style.setProperty('--hs',hs);hsLast=hs}}
 if(!rmOn())parUpd();pmRect=null;tk=0})}
stage.addEventListener('scroll',onScroll,{passive:true});
if(smallMq.addEventListener)smallMq.addEventListener('change',function(){collectPars();parUpd()});
addEventListener('load',function(){collectPars();parUpd()});
/* the orbit avatars animate a transform built from var(--a), which the browser cannot
   hand to the compositor, so it ticks all six on the main thread every frame. Pause them
   while the page is scrolling and while the hero is off screen (the 140 s orbit makes
   the short pause invisible). */
var ringEl=document.querySelector('.ringw'),heroEl=document.querySelector('.hero'),orbScroll=0,orbSeen=1,orbTimer=0;
var orbPaused=0;
function orbSync(){var on=orbScroll||!orbSeen?1:0;if(on===orbPaused||!ringEl)return;orbPaused=on;ringEl.classList.toggle('pause',!!on)}
stage.addEventListener('scroll',function(){orbScroll=1;orbSync();clearTimeout(orbTimer);orbTimer=setTimeout(function(){orbScroll=0;orbSync()},180)},{passive:true});
if(heroEl&&window.IntersectionObserver)new IntersectionObserver(function(es){orbSeen=es[0].isIntersecting?1:0;orbSync()},{root:stage,threshold:0}).observe(heroEl);
/* one spotlight update per frame, with the element rect cached instead of read on every mouse event */
document.addEventListener('pointermove',function(e){var g=e.target.closest&&e.target.closest('.glass');if(!g)return;if(g!==pmEl){pmEl=g;pmRect=g.getBoundingClientRect()}pmX=e.clientX;pmY=e.clientY;if(pmRaf)return;pmRaf=requestAnimationFrame(function(){pmRaf=0;var el=pmEl,r=pmRect;if(!el||!r)return;el.style.setProperty('--mx',(pmX-r.left)+'px');el.style.setProperty('--my',(pmY-r.top)+'px')})},{passive:true});
$$('.cal,.hero,.ringw,#rev').forEach(function(e,i){e.setAttribute('data-par','');e.style.setProperty('--s',[10,-4,-12,-6][i]||6)});
/* ===== live actions: every button changes real state, not just a toast ===== */
var MK={addMember:'Add a team member',addMemberD:'They are added to the local member list in this demo.',name:'Full name',role:'Role',status:'Status',workload:'Workload, %',add:'Add member',cancel:'Cancel',save:'Save',close:'Close',
newProject:'Create a project',newProjectD:'It appears in Projects and the sprint timeline.',projCta:'Create project',client:'Client',due:'Due date',progress:'Progress, %',stActive:'Active',stReview:'In review',stDone:'Done',stPlan:'Planning',
newEvent:'Add a calendar event',newEventD:'It appears in the weekly schedule.',title:'Title',day:'Day',time:'Start time',dur:'Duration, hours',place:'Place',addEvent:'Add event',
deal:'Record a deal',dealD:'The amount is added to this month’s profit.',amount:'Amount, $',clientN:'Client',record:'Record deal',
profE:'Edit profile',profED:'Change the name and email shown in the workspace.',email:'Email',saved:'Profile saved',
payT:'Pay the team',payD:'Send $8.4K to 24 teammates for Sprint 24?',pay:'Pay now',paid:'Payment sent to 24 teammates',
annT:'New announcement',annD:'It is posted to Recent activity.',ann:'Message',post:'Publish',posted:'Announcement published',
notes:'Notifications',markAll:'Mark all read',allRead:'All notifications are read',
msgT:'Message to',msgD:'Write a note to your teammate.',send:'Send',member:'Team member',designer:'Designer',
downloaded:'Report downloaded',backedUp:'Last backup just now'};
/* every modal label is translated through the one dictionary (LB) via tCore */
function tx(k){return tCore(MK[k]||k)}
var mmo=null,fOpen=null,fBack=null;
function mFocus(w){return $$('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',w).filter(function(el){return !el.hidden&&(el.offsetWidth||el.offsetHeight||el.getClientRects().length>0)})}
function closeM(){var back=fBack;if(mmo){if(mmo.parentNode)mmo.parentNode.removeChild(mmo);mmo=null}document.body.classList.remove('mo');fBack=null;
 if(back&&back.focus&&document.contains(back)){try{back.focus({preventScroll:true})}catch(e){back.focus()}}}
function openM(o){
 var from=o.opener||fOpen||(document.activeElement&&document.activeElement!==document.body?document.activeElement:null);
 closeM();
 var w=document.createElement('div'),f='';
 w.className='mbox';
 if(o.html)f=o.html;
 else (o.fields||[]).forEach(function(x){
  var id='mf_'+x.k;
  f+='<label class="mfl" for="'+id+'">'+x.label+'</label>';
  if(x.type=='select'){f+='<select class="f" id="'+id+'" name="'+x.k+'">'+x.options.map(function(op){return '<option value="'+op[0]+'"'+(op[0]==x.value?' selected':'')+'>'+op[1]+'</option>'}).join('')+'</select>'}
  else if(x.type=='textarea'){f+='<textarea class="f" id="'+id+'" name="'+x.k+'" placeholder="'+(x.ph?tCore(x.ph):'')+'">'+esc(x.value||'')+'</textarea>'}
  else{f+='<input class="f" id="'+id+'" name="'+x.k+'" type="'+(x.type||'text')+'" value="'+esc(x.value==null?'':x.value)+'" placeholder="'+(x.ph?tCore(x.ph):'')+'"'+(x.min!=null?' min="'+x.min+'"':'')+(x.max!=null?' max="'+x.max+'"':'')+'>'}
 });
 w.innerHTML='<form class="mcard glass" role="dialog" aria-modal="true" aria-labelledby="mtit"><h3 id="mtit">'+o.title+'</h3>'+(o.desc?'<p class="msub">'+o.desc+'</p>':'')+'<div class="mbody">'+f+'</div><div class="mact"><button type="button" class="btn mcancel">'+(o.cancel||tx('cancel'))+'</button>'+(o.submit?'<button type="submit" class="btn dk">'+o.submit+'</button>':'')+'</div></form>';
 document.body.appendChild(w);mmo=w;fBack=from;fOpen=null;document.body.classList.add('mo');
 w.addEventListener('keydown',function(e){
  if(e.key!=='Tab')return;
  var f=mFocus(w);if(!f.length){e.preventDefault();return}
  var i=f.indexOf(document.activeElement);
  if(e.shiftKey){if(i<=0){e.preventDefault();f[f.length-1].focus()}}
  else if(i<0||i===f.length-1){e.preventDefault();f[0].focus()}
 });
 w.addEventListener('click',function(e){if(e.target===w)closeM()});
 w.querySelector('.mcancel').addEventListener('click',closeM);
 w.querySelector('form').addEventListener('submit',function(e){e.preventDefault();var d={};$$('.mbody .f',w).forEach(function(el){d[el.name]=el.value});if(o.onSubmit&&o.onSubmit(d)===false)return;closeM()});
 var fi=w.querySelector('input,select,textarea');if(fi)setTimeout(function(){fi.focus()},40);
}
addEventListener('keydown',function(e){if(e.key=='Escape'&&mmo)closeM()});
var DSK='cx.data.v1',PSK='cx.profile.v1';
function saveData(){try{localStorage.setItem(DSK,JSON.stringify({m:M,p:PJ,e:EVT,r:R,mg:MG.map(function(m){return {k:m[2],u:m[4]?1:0,r:m[6]||[]}})}))}catch(e){}}
function reView(v,fn){var el=$('#v-'+v);if(!el)return;el.innerHTML=fn();langWalk(el);obs(el)}
function reTeam(){reView('team',pTeam)}
function reProj(){reView('projects',pProjects)}
function reSched(force){if(!force&&SCHED_STAMP===lang+TF+SV)return;SCHED_STAMP=lang+TF+SV;reView('schedule',pSchedule)}
function reInbox(){reView('inbox',pInbox)}
function heroCount(){$('#v-dashboard .kp b').textContent=''+(6+PJ.length)}
function fmtDue(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||'');if(!m)return '—';return ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][+m[2]-1]+' '+m[3]}
function addMemberDialog(){openM({title:tx('addMember'),desc:tx('addMemberD'),submit:tx('add'),fields:[
 {k:'name',label:tx('name'),ph:'Aziza Karimova'},
 {k:'role',label:tx('role'),ph:'Design lead'},
 {k:'status',label:tx('status'),type:'select',value:'online',options:[['online',tCore('online')],['busy',tCore('busy')],['away',tCore('away')],['offline',tCore('offline')]]},
 {k:'load',label:tx('workload'),type:'number',value:50,min:0,max:100}],
 onSubmit:function(d){var n=(d.name||'').trim();if(!n){toast(tx('name'));return false}
  M.push([n,(d.role||'').trim()||tx('designer'),d.status||'online',M.length%AV.length,Math.max(0,Math.min(100,parseInt(d.load,10)||0))]);
  saveData();reTeam();toast(tx('Member added'));return true}})}
function addProjectDialog(){openM({title:tx('newProject'),desc:tx('newProjectD'),submit:tx('projCta'),fields:[
 {k:'name',label:tx('title'),ph:'Aurora Website'},
 {k:'client',label:tx('client'),ph:'Nordlicht GmbH'},
 {k:'status',label:tx('status'),type:'select',value:'a',options:[['a',tx('stActive')],['r',tx('stReview')],['d',tx('stDone')],['p',tx('stPlan')]]},
 {k:'due',label:tx('due'),type:'date',value:'2026-12-01'},
 {k:'pr',label:tx('progress'),type:'number',value:20,min:0,max:100}],
 onSubmit:function(d){var n=(d.name||'').trim();if(!n){toast(tx('title'));return false}
  var p=Math.max(0,Math.min(100,parseInt(d.pr,10)||0));
  PJ.push([n,(d.client||'').trim()||'—',d.status||'a',p,[M.length%AV.length,(M.length+1)%AV.length],fmtDue(d.due),8,'50% 50%','rgba(229,72,59,.5)']);
  saveData();reProj();heroCount();toast('New project created');return true}})}
function addEventDialog(){var dn=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
 openM({title:tx('newEvent'),desc:tx('newEventD')+' '+tx('Events run from 8:00 to 18:00.'),submit:tx('addEvent'),fields:[
 {k:'title',label:tx('title'),ph:'Design critique'},
 {k:'day',label:tx('day'),type:'select',value:''+selDay,options:dn.map(function(day,i){return [''+i,tCore(day)]})},
 {k:'time',label:tx('time'),type:'time',value:'10:00',min:'08:00',max:'17:00'},
 {k:'dur',label:tx('dur'),type:'number',value:1,min:1,max:8},
 {k:'place',label:tx('place'),ph:tCore('Room Aurora')}],
 onSubmit:function(d){var t=/^(\d{1,2}):(\d{2})/.exec(d.time||'')||[0,'10','00'];var off=(+t[1])-8+(+t[2])/60,dur=Math.max(1,parseInt(d.dur,10)||1);
  if(off<0||off+dur>HR){toast(tx('Time must be between 8:00 and 18:00'));return false}
  var i=parseInt(d.day,10)||0;
  EVT[i]=EVT[i]||[];EVT[i].push([off,dur,(d.title||'').trim()||tx('newEvent'),(d.place||'').trim()||tCore('Remote'),'#e5483b']);
  saveData();reSched(1);toast('Event created');return true}})}
function dealDialog(){openM({title:tx('deal'),desc:tx('dealD'),submit:tx('record'),fields:[
 {k:'client',label:tx('clientN'),ph:'Nordlicht GmbH'},
 {k:'amount',label:tx('amount'),type:'number',value:5000,min:1}],
 onSubmit:function(d){var a=Math.max(0,+d.amount||0);if(!a){toast(tx('amount'));return false}
  [3,6,12].forEach(function(p){var ar=R[p][0];ar[ar.length-1]=Math.round((ar[ar.length-1]+a/1000)*10)/10;R[p][3]=(+R[p][3]||0)+1});
  saveData();var on=$('#tabs .on');chart(on?+on.dataset.m:6);replay('#chart rect','transform','scaleY(0)');toast('New deal recorded');return true}})}
function setProfile(n,e){var me=$('.me .nm b'),em=$('.me .nm small');if(me)me.textContent=n;if(em)em.textContent=e;
 var pr=$('#v-settings .prof');if(pr){var h=pr.querySelector('h2'),s=pr.querySelector('small');if(h)h.textContent=n;if(s)s.textContent=e}
 V.dashboard[0]='Good afternoon, '+n;if((document.body.dataset.view||'dashboard')=='dashboard')$('#ttl').textContent=V.dashboard[0]}
function profDialog(){var me=$('.me .nm b'),em=$('.me .nm small');
 openM({title:tx('profE'),desc:tx('profED'),submit:tx('save'),fields:[
 {k:'name',label:tx('name'),value:me?me.textContent:'Code XR'},
 {k:'email',label:tx('email'),value:em?em.textContent:'hello@codexr.studio'}],
 onSubmit:function(d){var n=(d.name||'').trim()||'Code XR',e=(d.email||'').trim();setProfile(n,e);
  try{localStorage.setItem(PSK,JSON.stringify({n:n,e:e}))}catch(_){}
  toast('Profile saved');return true}})}
function msgDialog(i){var m=M[i];if(!m)return;
 openM({title:tx('msgT')+' '+m[0].split(' ')[0],desc:m[1],submit:tx('send'),fields:[{k:'body',label:tx('ann'),type:'textarea',ph:tx('msgD')}],
 onSubmit:function(d){var b=(d.body||'').trim();if(!b)return false;
  MG.unshift([m[3],m[0],'Direct message','just now',0,[b.replace(/</g,'&lt;')]]);uc();reInbox();toast('Message sent');return true}})}
function profView(i){var m=M[i];if(!m)return;
 openM({title:m[0],cancel:tx('close'),html:'<div class="mprof">'+ph(m[3],56)+'<div><b>'+m[0]+'</b><small>'+m[1]+' · '+tCore(m[2])+'</small></div></div><p class="msub">'+tCore('Workload')+': '+m[4]+'%</p><div class="bh"><i style="--w:'+m[4]+'%"></i></div>'})}
function notesDialog(){var un=MG.filter(function(m){return m[4]});
 openM({title:tx('notes'),cancel:tx('close'),submit:un.length?tx('markAll'):null,
 html:un.length?un.map(function(m){return '<div class="mnote">'+ph(m[0],34)+'<div><b>'+m[1]+'</b><small>'+tCore(m[2])+' · '+tCore(m[3])+'</small></div></div>'}).join(''):'<p class="msub">'+tx('allRead')+'</p>',
 onSubmit:function(){MG.forEach(function(m){m[4]=0});uc();reInbox();var c=$('#nbell .cnt');if(c)c.hidden=true;toast(tx('allRead'));return true}})}
function backupNow(){
 var pack={m:M,p:PJ,e:EVT,r:R,t:Date.now(),mg:MG.map(function(m){return {k:m[2],u:m[4]?1:0,r:m[6]||[]}})},back;
 try{localStorage.setItem(BKK,JSON.stringify(pack));back=JSON.parse(localStorage.getItem(BKK)||'null')}catch(e){}
 if(!back||!(back.m instanceof Array)||back.m.length!==M.length){toast(tx('Backup failed'));return}
 BKTS=back.t;
 var c=$('#qas [data-qa=arch] small');if(c)say(c,bkW());
 var b=$('#v-settings [data-act=backup]');if(b){var sm=b.closest('.set')&&b.closest('.set').querySelector('small');if(sm)say(sm,bkW())}
 toast(tx('Backup complete'))}
function qaAct(k,el){fOpen=el||null;
 if(k=='check'){go('projects',0,1);var f=$('#v-projects .seg button[data-f="r"]');if(f)f.click()}
 else if(k=='dollar'){openM({title:tx('payT'),desc:tx('payD')+' '+tx('Demo: no money is sent. This only simulates the payment flow.'),submit:tx('Simulate payment'),onSubmit:function(){toast(tx('Demo: payment simulated — no money was sent'));return true}})}
 else if(k=='mega'){openM({title:tx('annT'),desc:tx('annD'),submit:tx('post'),fields:[{k:'body',label:tx('ann'),type:'textarea',ph:tx('annD')}],
  onSubmit:function(d){var b=(d.body||'').trim();if(!b)return false;var a=$('#act');
   if(a){var r=document.createElement('div');r.className='row';r.textContent=b;var s=document.createElement('span');s.textContent='just now';r.appendChild(s);a.prepend(r)}
   toast('Announcement published');return true}})}
 else if(k=='head')go('inbox',0,1);
 else if(k=='dload'){var rows=[['Project','Client','Status','Progress','Due']].concat(PJ.map(function(p){return [p[0],p[1],SL[p[2]],p[3]+'%',p[5]]}));
  var csv=rows.map(function(r){return r.map(function(c){return '"'+String(c).replace(/"/g,'""')+'"'}).join(',')}).join('\n');
  var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='code-xr-report.csv';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},600);toast(tx('downloaded'))}
 else if(k=='arch')backupNow()}
function act(b){fOpen=b;var a=b.dataset.act;
 if(a=='nm')addMemberDialog();
 else if(a=='np')addProjectDialog();
 else if(a=='ae')addEventDialog();
 else if(a=='msg')msgDialog(+b.dataset.i);
 else if(a=='prof')profView(+b.dataset.i);
 else if(a=='profedit')profDialog();
 else if(a=='backup')backupNow()}
document.addEventListener('click',function(e){var b=e.target.closest('[data-act]');if(!b||b.closest('#more'))return;act(b)});
function loadState(){try{
 var d=JSON.parse(localStorage.getItem(DSK)||'null');
 if(d&&d.m instanceof Array&&d.m.length>=6)M=d.m;
 if(d&&d.p instanceof Array&&d.p.length>=6)PJ=d.p;
 if(d&&d.e instanceof Array&&d.e.length==7)EVT=d.e;
 if(d&&d.r&&d.r[6]&&d.r[6][0] instanceof Array){R=d.r;var on=$('#tabs .on');chart(on?+on.dataset.m:6)}
 if(d&&d.mg instanceof Array)d.mg.forEach(function(sv){MG.forEach(function(mm){if(mm[2]==sv.k){mm[4]=sv.u?1:0;if(sv.r instanceof Array)mm[6]=sv.r}})});
 var pr=JSON.parse(localStorage.getItem(PSK)||'null');
 if(pr&&pr.n)setProfile(pr.n,pr.e||'');
 if(d&&d.m)reTeam();
 if(d&&d.p)reProj();
 if(d&&d.e)reSched(1);
}catch(e){}}
MG.forEach(function(m){if(!(m[6] instanceof Array))m[6]=[]});
loadState();heroCount();uc();
go(location.hash.slice(1)||'dashboard');
$$('#v-settings [data-f=ru]').forEach(function(b){b.setAttribute('lang','ru')});$$('#v-settings [data-f=uz]').forEach(function(b){b.setAttribute('lang','uz')});
})();
