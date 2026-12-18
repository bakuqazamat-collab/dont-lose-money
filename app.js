const T={
en:{title:"Don't Lose Money",sections:{sub:'Subscriptions',bill:'Fines and bills',ret:'Returns',war:'Warranties',doc:'Documents'},found:n=>'Added by itself: '+n,skipped:n=>'Inactive ones skipped: '+n,noActive:'No active subscriptions on this screenshot',monthly:'Counted as monthly.',undo:'Undo',toggle:'Change period',how2:'Take a screenshot of your subscriptions list and add it. Everything is filled in for you.',themes:{plain:'Classic',rose:'Soft',steel:'Dark'},hooray:'You saved it!',nice:'Done in time!',great:'Great, keep going',saveOk:'Reminder saved!',saveHint:'Add it to your phone calendar so you do not miss it.',later:'Later',savedSum:'You saved',riskSum:'Payments in the next 30 days',showAll:'Show all',none:'Nothing here yet',empty:'Nothing yet. Add a screenshot of a subscription, receipt, warranty, bill or document.',shot:'Add screenshot',manual:'Add manually',reading:'Reading your screenshot…',fail:'Could not read everything. Check the fields.',check:'Check and save',type:'What is it',name:'Name',price:'Amount (optional for documents)',cur:'Currency',per:'Billed every',week:'week',month:'month',year:'year',date:'Deadline or next charge',save:'Save reminder',back:'Back',need:'Enter a name and a date from today on. A subscription also needs an amount.',today:'today',inDays:n=>'in '+n+' days',late:n=>n+' days overdue',cal:'Add to calendar',del:'Remove',share:'Share my result',copied:'Copied. Paste it to a friend.',shareText:s=>'I saved '+s+" with Don't Lose Money.",limit:'Free plan holds 5 reminders. Unlimited will be $2 a month or $15 a year (not sold in this test).',
types:{sub:'Subscription',ret:'Return',war:'Warranty',bill:'Bill or fine',doc:'Document or insurance'},
done:{sub:'I cancelled it',ret:'I returned it',war:'Repaired for free',bill:'Paid on time',doc:'Renewed'},
remind:{sub:n=>'Cancel '+n+' before you are charged',ret:n=>'Return '+n+' while you still can',war:n=>'Warranty for '+n+' ends soon',bill:n=>'Pay '+n+' before the late fee',doc:n=>'Renew '+n},
open:'Open my subscriptions',how:'How to cancel',ios:['Open the subscriptions page','Choose the service','Tap Cancel Subscription'],and:['Open the subscriptions page','Choose the service','Tap Cancel subscription'],site:'Paid on a website? Cancel in your account there.'},
ru:{title:'Не потеряй деньги',sections:{sub:'Подписки',bill:'Штрафы и счета',ret:'Возвраты',war:'Гарантии',doc:'Документы'},found:n=>'Добавил сам: '+n,skipped:n=>'Неактивные пропустил: '+n,noActive:'На скриншоте нет активных подписок',monthly:'Посчитал как помесячные.',undo:'Отменить',toggle:'Сменить период',how2:'Сделай скриншот списка подписок и добавь его. Всё заполнится само.',themes:{plain:'Обычный',rose:'Нежный',steel:'Тёмный'},hooray:'Деньги остались у тебя!',nice:'Успел вовремя!',great:'Отлично, дальше',saveOk:'Напоминание сохранено!',saveHint:'Добавь в календарь телефона, чтобы не пропустить.',later:'Позже',savedSum:'Ты сберёг',riskSum:'Оплаты в ближайшие 30 дней',showAll:'Показать всё',none:'Здесь пока пусто',empty:'Пока пусто. Добавь скриншот подписки, чека, гарантии, счёта или документа.',shot:'Добавить скриншот',manual:'Добавить вручную',reading:'Читаю скриншот…',fail:'Прочиталось не всё. Проверь поля.',check:'Проверь и сохрани',type:'Что это',name:'Название',price:'Сумма (для документов не обязательно)',cur:'Валюта',per:'Списывают каждый',week:'неделя',month:'месяц',year:'год',date:'Крайний срок или следующее списание',save:'Сохранить напоминание',back:'Назад',need:'Нужны название и дата не раньше сегодняшней. Для подписки ещё сумма.',today:'сегодня',inDays:n=>'через '+n+' дн.',late:n=>'просрочено на '+n+' дн.',cal:'В календарь',del:'Удалить',share:'Поделиться результатом',copied:'Скопировано. Отправь другу.',shareText:s=>'Я сберёг '+s+' с приложением «Не потеряй деньги».',limit:'Бесплатно до 5 напоминаний. Без ограничений будет $2 в месяц или $15 в год (в пробной версии не продаётся).',
types:{sub:'Подписка',ret:'Возврат покупки',war:'Гарантия',bill:'Счёт или штраф',doc:'Документ или страховка'},
done:{sub:'Я отменил',ret:'Я вернул',war:'Починили бесплатно',bill:'Оплатил вовремя',doc:'Продлил'},
remind:{sub:n=>'Отмени '+n+', пока не списали',ret:n=>'Верни '+n+', пока принимают',war:n=>'Гарантия на '+n+' скоро кончится',bill:n=>'Оплати '+n+' без пени',doc:n=>'Продли '+n},
open:'Открыть мои подписки',how:'Как отменить',ios:['Открой страницу подписок','Выбери сервис','Нажми «Отменить подписку»'],and:['Открой страницу подписок','Выбери сервис','Нажми «Отменить подписку»'],site:'Платил на сайте? Отменяй в личном кабинете там.'}};
T.az={title:'Pulunu itirmə',sections:{sub:'Abunəliklər',bill:'Cərimələr və hesablar',ret:'Qaytarmalar',war:'Zəmanətlər',doc:'Sənədlər'},found:n=>'Özü əlavə etdi: '+n,skipped:n=>'Aktiv olmayanlar buraxıldı: '+n,noActive:'Bu ekran şəklində aktiv abunəlik yoxdur',monthly:'Aylıq hesablandı.',undo:'Geri qaytar',toggle:'Müddəti dəyiş',how2:'Abunəliklər siyahısının ekran şəklini çək və əlavə et. Hər şey özü doldurulur.',themes:{plain:'Adi',rose:'Zərif',steel:'Tünd'},hooray:'Pul səndə qaldı!',nice:'Vaxtında etdin!',great:'Əla, davam',saveOk:'Xatırlatma saxlandı!',saveHint:'Unutmamaq üçün telefonun təqviminə əlavə et.',later:'Sonra',savedSum:'Qənaət etdin',riskSum:'Növbəti 30 gündə ödənişlər',showAll:'Hamısını göstər',none:'Burada hələ heç nə yoxdur',empty:'Hələ boşdur. Abunəlik, çek, zəmanət, hesab və ya sənədin ekran şəklini əlavə et.',shot:'Ekran şəkli əlavə et',manual:'Əl ilə əlavə et',reading:'Ekran şəkli oxunur…',fail:'Hər şey oxunmadı. Xanaları yoxla.',check:'Yoxla və saxla',type:'Bu nədir',name:'Ad',price:'Məbləğ (sənəd üçün vacib deyil)',cur:'Valyuta',per:'Nə qədərdən bir tutulur',week:'həftə',month:'ay',year:'il',date:'Son tarix və ya növbəti ödəniş',save:'Xatırlatmanı saxla',back:'Geri',need:'Ad və bu gündən gec olmayan tarix lazımdır. Abunəlik üçün məbləğ də.',today:'bu gün',inDays:n=>n+' gündən sonra',late:n=>n+' gün gecikib',cal:'Təqvimə',del:'Sil',share:'Nəticəni paylaş',copied:'Kopyalandı. Dostuna göndər.',shareText:s=>'«Pulunu itirmə» ilə '+s+' qənaət etdim.',
types:{sub:'Abunəlik',ret:'Qaytarma',war:'Zəmanət',bill:'Hesab və ya cərimə',doc:'Sənəd və ya sığorta'},done:{sub:'Ləğv etdim',ret:'Qaytardım',war:'Pulsuz təmir edildi',bill:'Vaxtında ödədim',doc:'Yenilədim'},remind:{sub:n=>'Pul tutulmamış '+n+' abunəliyini ləğv et',ret:n=>n+' – hələ qəbul edirlər, qaytar',war:n=>n+' zəmanəti tezliklə bitir',bill:n=>n+' – cərimə artmamış ödə',doc:n=>n+' – yenilə'},
open:'Abunəliklərimi aç',how:'Necə ləğv etməli',ios:['Abunəlik səhifəsini aç','Xidməti seç','«Abunəliyi ləğv et» düyməsini bas'],and:['Abunəlik səhifəsini aç','Xidməti seç','«Abunəliyi ləğv et» düyməsini bas'],site:'Saytda ödəmisən? Oradakı şəxsi kabinetdən ləğv et.'};
T.tr={title:'Paranı kaybetme',sections:{sub:'Abonelikler',bill:'Cezalar ve faturalar',ret:'İadeler',war:'Garantiler',doc:'Belgeler'},found:n=>'Kendi ekledi: '+n,skipped:n=>'Aktif olmayanlar atlandı: '+n,noActive:'Bu ekran görüntüsünde aktif abonelik yok',monthly:'Aylık sayıldı.',undo:'Geri al',toggle:'Süreyi değiştir',how2:'Abonelik listenin ekran görüntüsünü al ve ekle. Her şey kendiliğinden dolar.',themes:{plain:'Klasik',rose:'Yumuşak',steel:'Koyu'},hooray:'Paran sende kaldı!',nice:'Tam zamanında!',great:'Harika, devam',saveOk:'Hatırlatma kaydedildi!',saveHint:'Unutmamak için telefon takvimine ekle.',later:'Sonra',savedSum:'Biriktirdiğin',riskSum:'Önümüzdeki 30 gündeki ödemeler',showAll:'Tümünü göster',none:'Burada henüz bir şey yok',empty:'Henüz boş. Abonelik, fiş, garanti, fatura veya belge ekran görüntüsü ekle.',shot:'Ekran görüntüsü ekle',manual:'Elle ekle',reading:'Ekran görüntüsü okunuyor…',fail:'Her şey okunamadı. Alanları kontrol et.',check:'Kontrol et ve kaydet',type:'Bu nedir',name:'Ad',price:'Tutar (belgeler için zorunlu değil)',cur:'Para birimi',per:'Ne sıklıkla çekiliyor',week:'hafta',month:'ay',year:'yıl',date:'Son tarih veya sonraki ödeme',save:'Hatırlatmayı kaydet',back:'Geri',need:'Ad ve bugünden itibaren bir tarih gerekli. Abonelik için tutar da.',today:'bugün',inDays:n=>n+' gün sonra',late:n=>n+' gün gecikti',cal:'Takvime',del:'Sil',share:'Sonucumu paylaş',copied:'Kopyalandı. Arkadaşına gönder.',shareText:s=>'«Paranı kaybetme» ile '+s+' biriktirdim.',
types:{sub:'Abonelik',ret:'İade',war:'Garanti',bill:'Fatura veya ceza',doc:'Belge veya sigorta'},done:{sub:'İptal ettim',ret:'İade ettim',war:'Ücretsiz onarıldı',bill:'Zamanında ödedim',doc:'Yeniledim'},remind:{sub:n=>'Para çekilmeden '+n+' aboneliğini iptal et',ret:n=>n+' ürününü süre bitmeden iade et',war:n=>n+' garantisi yakında bitiyor',bill:n=>n+' – gecikme cezasından önce öde',doc:n=>n+' – yenile'},
open:'Aboneliklerimi aç',how:'Nasıl iptal edilir',ios:['Abonelikler sayfasını aç','Hizmeti seç','«Aboneliği iptal et» düğmesine bas'],and:['Abonelikler sayfasını aç','Hizmeti seç','«Aboneliği iptal et» düğmesine bas'],site:'Web sitesinden mi ödedin? Oradaki hesabından iptal et.'};
T.es={title:'No pierdas dinero',sections:{sub:'Suscripciones',bill:'Multas y facturas',ret:'Devoluciones',war:'Garantías',doc:'Documentos'},found:n=>'Añadidos solos: '+n,skipped:n=>'Inactivas omitidas: '+n,noActive:'No hay suscripciones activas en esta captura',monthly:'Contadas como mensuales.',undo:'Deshacer',toggle:'Cambiar periodo',how2:'Haz una captura de tu lista de suscripciones y añádela. Todo se rellena solo.',themes:{plain:'Clásico',rose:'Suave',steel:'Oscuro'},hooray:'¡Tu dinero se queda contigo!',nice:'¡A tiempo!',great:'Genial, seguir',saveOk:'¡Recordatorio guardado!',saveHint:'Añádelo al calendario del teléfono para no olvidarlo.',later:'Luego',savedSum:'Has ahorrado',riskSum:'Pagos en los próximos 30 días',showAll:'Ver todo',none:'Aquí aún no hay nada',empty:'Aún no hay nada. Añade una captura de una suscripción, recibo, garantía, factura o documento.',shot:'Añadir captura',manual:'Añadir a mano',reading:'Leyendo tu captura…',fail:'No se pudo leer todo. Revisa los campos.',check:'Revisa y guarda',type:'Qué es',name:'Nombre',price:'Importe (opcional en documentos)',cur:'Moneda',per:'Se cobra cada',week:'semana',month:'mes',year:'año',date:'Fecha límite o próximo cobro',save:'Guardar recordatorio',back:'Atrás',need:'Pon un nombre y una fecha desde hoy. Una suscripción necesita también el importe.',today:'hoy',inDays:n=>'en '+n+' días',late:n=>n+' días de retraso',cal:'Al calendario',del:'Quitar',share:'Compartir mi resultado',copied:'Copiado. Pégalo a un amigo.',shareText:s=>'He ahorrado '+s+' con «No pierdas dinero».',
types:{sub:'Suscripción',ret:'Devolución',war:'Garantía',bill:'Factura o multa',doc:'Documento o seguro'},done:{sub:'La cancelé',ret:'Lo devolví',war:'Reparado gratis',bill:'Pagada a tiempo',doc:'Renovado'},remind:{sub:n=>'Cancela '+n+' antes de que te cobren',ret:n=>'Devuelve '+n+' mientras puedas',war:n=>'La garantía de '+n+' acaba pronto',bill:n=>'Paga '+n+' antes del recargo',doc:n=>'Renueva '+n},
open:'Abrir mis suscripciones',how:'Cómo cancelar',ios:['Abre la página de suscripciones','Elige el servicio','Pulsa «Cancelar suscripción»'],and:['Abre la página de suscripciones','Elige el servicio','Pulsa «Cancelar suscripción»'],site:'¿Pagaste en una web? Cancela desde tu cuenta allí.'};
const EXTRA={
en:{cost:'Your subscriptions cost',perYear:'a year',listTab:'List',calTab:'Calendar',monthSum:'To pay this month',noDay:'Nothing on this day',perMonth:'a month',start:'Start',next:'Next',skip:'Skip',welcome:[['📸','Take a screenshot','Subscriptions, a fine, a receipt. Add it and the app fills in everything itself.'],['🗂️','All in its place','Subscriptions, loans, fines, returns, warranties and documents each have their own color.'],['⏰','Never pay extra','Add a reminder to your calendar. Your data stays only on your phone.']]},
ru:{cost:'На подписки уходит',perYear:'в год',listTab:'Список',calTab:'Календарь',monthSum:'К оплате за месяц',noDay:'В этот день ничего нет',perMonth:'в месяц',start:'Начать',next:'Дальше',skip:'Пропустить',welcome:[['📸','Сделай скриншот','Подписки, штраф, чек. Добавь его, и приложение всё заполнит само.'],['🗂️','Всё по местам','Подписки, кредиты, штрафы, возвраты, гарантии и документы — у каждого свой цвет.'],['⏰','Не плати лишнего','Добавь напоминание в календарь. Данные остаются только в твоём телефоне.']]},
az:{cost:'Abunəliklərə gedən pul',perYear:'ildə',listTab:'Siyahı',calTab:'Təqvim',monthSum:'Bu ay ödəniləcək',noDay:'Bu gündə heç nə yoxdur',perMonth:'ayda',start:'Başla',next:'İrəli',skip:'Keç',welcome:[['📸','Ekran şəkli çək','Abunəliklər, cərimə, çek. Əlavə et, tətbiq hər şeyi özü doldurur.'],['🗂️','Hər şey öz yerində','Abunəlik, kredit, cərimə, qaytarma, zəmanət və sənədlərin hər birinin öz rəngi var.'],['⏰','Artıq pul ödəmə','Xatırlatmanı təqvimə əlavə et. Məlumatlar yalnız sənin telefonunda qalır.']]},
tr:{cost:'Aboneliklere giden para',perYear:'yılda',listTab:'Liste',calTab:'Takvim',monthSum:'Bu ay ödenecek',noDay:'Bu günde bir şey yok',perMonth:'ayda',start:'Başla',next:'İleri',skip:'Atla',welcome:[['📸','Ekran görüntüsü al','Abonelikler, ceza, fiş. Ekle, uygulama her şeyi kendi doldursun.'],['🗂️','Her şey yerli yerinde','Abonelik, kredi, ceza, iade, garanti ve belgelerin her birinin kendi rengi var.'],['⏰','Fazla ödeme','Hatırlatmayı takvime ekle. Veriler sadece senin telefonunda kalır.']]},
es:{cost:'Tus suscripciones cuestan',perYear:'al año',listTab:'Lista',calTab:'Calendario',monthSum:'A pagar este mes',noDay:'Nada este día',perMonth:'al mes',start:'Empezar',next:'Siguiente',skip:'Saltar',welcome:[['📸','Haz una captura','Suscripciones, una multa, un recibo. Añádela y la app lo rellena todo.'],['🗂️','Todo en su sitio','Suscripciones, créditos, multas, devoluciones, garantías y documentos, cada uno con su color.'],['⏰','No pagues de más','Añade el recordatorio al calendario. Tus datos se quedan solo en tu teléfono.']]}};
for(const k in EXTRA)Object.assign(T[k],EXTRA[k]);
// loans: a monthly payment that stays until it is paid
const LOAN={
en:['Loans','Loan','I paid this month',n=>'Pay the loan '+n+' on time','Payments left (optional)',(n,v)=>n+' payments left · '+v+' in total','Loan paid off!','Bank loan,Phone installment,Car loan','A subscription or a loan also needs an amount.'],
ru:['Кредиты','Кредит','Оплатил за месяц',n=>'Оплати кредит '+n+' вовремя','Сколько платежей осталось (не обязательно)',(n,v)=>'Осталось платежей: '+n+' · всего '+v,'Кредит закрыт!','Кредит в банке,Телефон в рассрочку,Автокредит','Для подписки и кредита ещё нужна сумма.'],
az:['Kreditlər','Kredit','Bu ayı ödədim',n=>n+' kreditini vaxtında ödə','Neçə ödəniş qalıb (vacib deyil)',(n,v)=>'Qalan ödəniş: '+n+' · cəmi '+v,'Kredit bağlandı!','Bank krediti,Telefon taksiti,Avtokredit','Abunəlik və kredit üçün məbləğ də lazımdır.'],
tr:['Krediler','Kredi','Bu ayı ödedim',n=>n+' kredisini zamanında öde','Kalan taksit sayısı (zorunlu değil)',(n,v)=>'Kalan taksit: '+n+' · toplam '+v,'Kredi kapandı!','Banka kredisi,Telefon taksidi,Taşıt kredisi','Abonelik ve kredi için tutar da gerekli.'],
es:['Créditos','Crédito','Pagué este mes',n=>'Paga a tiempo el crédito '+n,'Cuotas pendientes (opcional)',(n,v)=>'Quedan '+n+' cuotas · '+v+' en total','¡Crédito pagado!','Préstamo del banco,Teléfono a plazos,Crédito del coche','Una suscripción o un crédito necesitan también el importe.']};
for(const k in LOAN){const[sec,type,done,remind,leftAsk,leftLine,closed,names,need]=LOAN[k];T[k].sections.loan=sec;T[k].types.loan=type;T[k].done.loan=done;T[k].remind.loan=remind;Object.assign(T[k],{leftAsk,leftLine,closed,loanNames:names});T[k].need+=' '+need;}
// the same day of the month, n months later (31 January + 1 = end of February)
function addMonths(base,n,day){const d=new Date(base);d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(day||base.getDate(),new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return d;}
const LEAD={loan:3,sub:1,ret:2,war:14,bill:2,doc:30};
const KINDS={sub:{c:'#1f8a53',i:'🔁'},loan:{c:'#0d7f8c',i:'🏦'},bill:{c:'#d33a37',i:'🚨'},ret:{c:'#d9730d',i:'📦'},war:{c:'#2b6fd6',i:'🛠️'},doc:{c:'#7a4fc9',i:'📄'}};
const paint=(node,type)=>(node.style.setProperty('--c',KINDS[type].c),node);
const mult={week:52,month:12,year:1};
const load=(k,d)=>{try{return JSON.parse(localStorage[k])??d;}catch(e){return d;}};
let lang=T[localStorage.lang]?localStorage.lang:T[navigator.language.slice(0,2)]?navigator.language.slice(0,2):'en';
let items=load('items',[]),saved=load('saved',{});
const THEMES={plain:{color:'#1f7a4d',face:'🤑',rain:['🪙','💵','✨']},rose:{color:'#c2366b',face:'🥳',rain:['💖','🌸','🪙']},steel:{color:'#11151b',face:'😎',rain:['💰','⚡','🪙']}};
let theme=THEMES[localStorage.theme]?localStorage.theme:'plain';
function setTheme(k){theme=localStorage.theme=k;document.documentElement.dataset.theme=k;}
setTheme(theme);
function countUp(node,value,cur){const start=performance.now();const step=now=>{const k=Math.max(0,Math.min(1,(now-start)/900));node.textContent=money(value*(1-Math.pow(1-k,3)),cur);if(k<1)requestAnimationFrame(step);};node.textContent=money(value,cur);requestAnimationFrame(step);}
function overlay(face,title,nodes,rain){
 const o=el('div','overlay'),c=el('div','card pop');o.setAttribute('role','dialog');
 c.append(el('div','face',face),el('h1',null,title),...nodes(()=>o.remove()));
 if(rain)for(let i=0;i<36;i++){const d=el('span','drop',THEMES[theme].rain[i%3]);d.style.left=Math.random()*95+'%';d.style.animationDuration=1.6+Math.random()*1.8+'s';d.style.animationDelay=Math.random()*.8+'s';o.append(d);}
 o.append(c);app.append(o);}
const app=document.getElementById('app'),file=document.getElementById('file');
const t=k=>T[lang][k];
const money=(n,c)=>c+(c.length>1?' ':'')+Number(n.toFixed(2));
const sums=o=>Object.entries(o).map(([c,v])=>money(v,c)).join(' + ')||'$0';
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d;};
function due(x){const now=today(),base=new Date(x.date+'T00:00');let d=base;
 if(x.type==='sub')for(let i=1;d<now;i++){const b=new Date(base);if(x.per==='week')b.setDate(b.getDate()+7*i);else{const day=b.getDate();b.setDate(1);b.setMonth(b.getMonth()+(x.per==='year'?12:1)*i);b.setDate(Math.min(day,new Date(b.getFullYear(),b.getMonth()+1,0).getDate()));}d=b;}
 return{date:d,days:Math.round((d-now)/864e5)};}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function button(text,fn,cls){const b=el('button',cls,text);b.onclick=fn;return b;}
function screen(title,...nodes){app.replaceChildren();document.documentElement.lang=lang;const top=el('div','top'),h=el('h1',null,title),logo=el('img','logo');logo.src='icon-192.png';logo.alt='';h.prepend(logo);top.append(h,langs(home));const legal=el('a','legal',{en:'Privacy and terms',ru:'Конфиденциальность и условия',az:'Məxfilik və şərtlər',tr:'Gizlilik ve koşullar',es:'Privacidad y condiciones'}[lang]);legal.href='privacy.html';app.append(top,...nodes,legal);}
function langs(again){const s=el('select','lang');for(const[v,n]of[['en','EN'],['ru','RU'],['az','AZ'],['tr','TR'],['es','ES']]){const o=el('option',null,n);o.value=v;s.append(o);}s.value=lang;s.setAttribute('aria-label','Language');s.onchange=()=>{lang=localStorage.lang=s.value;again();};return s;}
function welcome(step=0){const[face,title,text]=t('welcome')[step],last=step===2,box=el('div','card welcome');
 box.append(el('div','face',face),el('h1',null,title),el('p','muted',text),el('div','dots',[0,1,2].map(i=>i===step?'●':'○').join(' ')));
 const done=()=>{localStorage.seen=1;home();};
 screen(t('title'),box,button(t(last?'start':'next'),()=>last?done():welcome(step+1),'main'));
 if(!last)app.append(button(t('skip'),done));
 app.querySelector('.lang').replaceWith(langs(()=>welcome(step)));}
const PRO={
en:{price:'$1.99 a month or $14.99 a year',features:['Unlimited records (free: 5)','All reminders to your calendar in one tap','Two reminders: 7 days and 1 day before','Yearly report','Photo of the receipt or document with a record','Monthly limit for subscriptions','What can I cancel: see the savings','Move and remove categories','Free trial alert: warns 3 days and 1 day before','Price rise alert','Split a subscription with friends','Notes: which card pays','Send the list to family','All styles'],on:'Turn on Pro (test, nothing is charged)',off:'Turn off Pro',onTitle:'Pro is on',full:'Free plan holds 5 records',waiting:n=>n+' more are waiting in Pro',see:'See Pro',allCal:'All reminders to calendar',report:'Yearly report',next12:'Payments in the next 12 months',bySub:'Subscriptions per year',demo:'Fill with examples',noDemo:'Remove examples',demoCal:'Examples are not added to your calendar. Add your own record first.',names:{ret:'Sneakers,Headphones,Jacket,Backpack,Watch',war:'Phone,Laptop,TV,Fridge,Washing machine',bill:'Parking fine,Speeding fine,Electricity,Internet,Water',doc:'Passport,Driving licence,Car insurance,Health insurance,Visa'}},
ru:{price:'$1.99 в месяц или $14.99 в год',features:['Записей без ограничений (бесплатно: 5)','Все напоминания в календарь одной кнопкой','Два напоминания: за 7 дней и за 1 день','Отчёт за год','Фото чека или документа прямо в записи','Лимит на подписки в месяц','Что можно отменить: сколько сэкономишь','Менять разделы местами и убирать лишние','Пробный период: предупредим за 3 дня и за 1 день','Сообщим, если подписка подорожала','Разделить подписку с друзьями','Заметки: какой картой платишь','Отправить список семье','Все стили'],on:'Включить Pro (проба, денег не берём)',off:'Выключить Pro',onTitle:'Pro включён',full:'Бесплатно помещается 5 записей',waiting:n=>'Ещё '+n+' ждут в Pro',see:'Посмотреть Pro',allCal:'Все напоминания в календарь',report:'Отчёт за год',next12:'Оплаты за следующие 12 месяцев',bySub:'Подписки за год',demo:'Заполнить примерами',noDemo:'Убрать примеры',demoCal:'Примеры в календарь не добавляются. Сначала добавь свою запись.',names:{ret:'Кроссовки,Наушники,Куртка,Рюкзак,Часы',war:'Телефон,Ноутбук,Телевизор,Холодильник,Стиральная машина',bill:'Штраф за парковку,Штраф за скорость,Свет,Интернет,Вода',doc:'Паспорт,Водительские права,Страховка машины,Медстраховка,Виза'}},
az:{price:'ayda $1.99 və ya ildə $14.99',features:['Limitsiz qeyd (pulsuz: 5)','Bütün xatırlatmalar bir toxunuşla təqvimə','İki xatırlatma: 7 gün və 1 gün əvvəl','İllik hesabat','Qeydə çek və ya sənəd şəkli','Abunəliklər üçün aylıq limit','Nəyi ləğv etmək olar: nə qədər qənaət','Bölmələrin yerini dəyiş və artıqlarını sil','Sınaq müddəti: 3 gün və 1 gün əvvəl xəbər','Abunəlik bahalaşsa xəbər','Abunəliyi dostlarla bölüş','Qeyd: hansı kartla ödəyirsən','Siyahını ailəyə göndər','Bütün üslublar'],on:'Pro-nu yandır (sınaq, pul tutulmur)',off:'Pro-nu söndür',onTitle:'Pro yandırıldı',full:'Pulsuz planda 5 qeyd yerləşir',waiting:n=>'Daha '+n+' qeyd Pro-da gözləyir',see:'Pro-ya bax',allCal:'Bütün xatırlatmalar təqvimə',report:'İllik hesabat',next12:'Növbəti 12 ayın ödənişləri',bySub:'Abunəliklər ildə',demo:'Nümunələrlə doldur',noDemo:'Nümunələri sil',demoCal:'Nümunələr təqvimə əlavə edilmir. Əvvəlcə öz qeydini əlavə et.',names:{ret:'Krossovka,Qulaqlıq,Gödəkçə,Çanta,Saat',war:'Telefon,Noutbuk,Televizor,Soyuducu,Paltaryuyan',bill:'Parkinq cəriməsi,Sürət cəriməsi,İşıq,İnternet,Su',doc:'Pasport,Sürücülük vəsiqəsi,Avtomobil sığortası,Tibbi sığorta,Viza'}},
tr:{price:'ayda $1.99 veya yılda $14.99',features:['Sınırsız kayıt (ücretsiz: 5)','Tüm hatırlatmalar tek dokunuşla takvime','İki hatırlatma: 7 gün ve 1 gün önce','Yıllık rapor','Kayda fiş veya belge fotoğrafı','Abonelikler için aylık limit','Neyi iptal edebilirim: ne kadar tasarruf','Bölümleri sırala ve gereksizleri kaldır','Deneme süresi: 3 gün ve 1 gün önce uyarı','Zam uyarısı','Aboneliği arkadaşlarla paylaş','Not: hangi karttan ödüyorsun','Listeyi aileye gönder','Tüm stiller'],on:'Pro\u2019yu aç (deneme, ücret alınmaz)',off:'Pro\u2019yu kapat',onTitle:'Pro açık',full:'Ücretsiz planda 5 kayıt var',waiting:n=>n+' kayıt daha Pro\u2019da bekliyor',see:'Pro\u2019ya bak',allCal:'Tüm hatırlatmalar takvime',report:'Yıllık rapor',next12:'Önümüzdeki 12 ayın ödemeleri',bySub:'Aboneliklerin yıllık tutarı',demo:'Örneklerle doldur',noDemo:'Örnekleri kaldır',demoCal:'Örnekler takvime eklenmez. Önce kendi kaydını ekle.',names:{ret:'Spor ayakkabı,Kulaklık,Mont,Sırt çantası,Saat',war:'Telefon,Dizüstü,Televizyon,Buzdolabı,Çamaşır makinesi',bill:'Park cezası,Hız cezası,Elektrik,İnternet,Su',doc:'Pasaport,Ehliyet,Araç sigortası,Sağlık sigortası,Vize'}},
es:{price:'$1.99 al mes o $14.99 al año',features:['Registros sin límite (gratis: 5)','Todos los recordatorios al calendario con un toque','Dos avisos: 7 días y 1 día antes','Informe anual','Foto del recibo o documento en el registro','Límite mensual de suscripciones','Qué puedo cancelar: cuánto ahorras','Ordena y quita categorías','Prueba gratis: aviso 3 días y 1 día antes','Aviso si sube el precio','Divide una suscripción con amigos','Notas: con qué tarjeta pagas','Envía la lista a la familia','Todos los estilos'],on:'Activar Pro (prueba, no se cobra)',off:'Desactivar Pro',onTitle:'Pro activado',full:'En el plan gratis caben 5 registros',waiting:n=>n+' más esperan en Pro',see:'Ver Pro',allCal:'Todos los avisos al calendario',report:'Informe anual',next12:'Pagos en los próximos 12 meses',bySub:'Suscripciones al año',demo:'Rellenar con ejemplos',noDemo:'Quitar ejemplos',demoCal:'Los ejemplos no se añaden al calendario. Añade primero un registro tuyo.',names:{ret:'Zapatillas,Auriculares,Chaqueta,Mochila,Reloj',war:'Teléfono,Portátil,Televisor,Nevera,Lavadora',bill:'Multa de aparcamiento,Multa de velocidad,Luz,Internet,Agua',doc:'Pasaporte,Carné de conducir,Seguro del coche,Seguro médico,Visado'}}};
const MORE={
en:{savedNote:'Subscriptions are counted for a year',demoNote:'This is an example, so it is not added to your total.',addPhoto:'Attach photo',showPhoto:'Photo',delPhoto:'Delete photo',close:'Close',noRoom:'No room for more photos on this phone.',limit:'Monthly limit',limitAsk:'Monthly limit for subscriptions (0 removes it)',over:'Over the limit by',left:'Left',cut:'What can I cancel',could:'You could save',used:'I use it',rare:'Rarely use',hint:'Mark what you rarely use.'},
ru:{savedNote:'Подписки считаем за год',demoNote:'Это пример, в общую сумму он не идёт.',addPhoto:'Прикрепить фото',showPhoto:'Фото',delPhoto:'Удалить фото',close:'Закрыть',noRoom:'На телефоне больше нет места для фото.',limit:'Лимит на месяц',limitAsk:'Лимит на подписки в месяц (0 — убрать)',over:'Больше лимита на',left:'Осталось',cut:'Что можно отменить',could:'Можно сэкономить',used:'Пользуюсь',rare:'Редко пользуюсь',hint:'Отметь то, чем пользуешься редко.'},
az:{savedNote:'Abunəliklər bir illik hesablanır',demoNote:'Bu nümunədir, ümumi məbləğə əlavə edilmir.',addPhoto:'Şəkil əlavə et',showPhoto:'Şəkil',delPhoto:'Şəkli sil',close:'Bağla',noRoom:'Telefonda şəkil üçün yer qalmayıb.',limit:'Aylıq limit',limitAsk:'Abunəliklər üçün aylıq limit (0 — silmək)',over:'Limitdən artıq',left:'Qalıb',cut:'Nəyi ləğv etmək olar',could:'Qənaət edə bilərsən',used:'İstifadə edirəm',rare:'Az istifadə edirəm',hint:'Az istifadə etdiklərini işarələ.'},
tr:{savedNote:'Abonelikler yıllık hesaplanır',demoNote:'Bu bir örnek, toplam tutara eklenmez.',addPhoto:'Fotoğraf ekle',showPhoto:'Fotoğraf',delPhoto:'Fotoğrafı sil',close:'Kapat',noRoom:'Telefonda fotoğraf için yer kalmadı.',limit:'Aylık limit',limitAsk:'Abonelikler için aylık limit (0 — kaldır)',over:'Limiti aşan',left:'Kalan',cut:'Neyi iptal edebilirim',could:'Tasarruf edebilirsin',used:'Kullanıyorum',rare:'Az kullanıyorum',hint:'Az kullandıklarını işaretle.'},
es:{savedNote:'Las suscripciones se cuentan por un año',demoNote:'Es un ejemplo, no se suma a tu total.',addPhoto:'Añadir foto',showPhoto:'Foto',delPhoto:'Borrar foto',close:'Cerrar',noRoom:'No queda sitio para más fotos en este teléfono.',limit:'Límite mensual',limitAsk:'Límite mensual de suscripciones (0 lo quita)',over:'Te pasas del límite en',left:'Quedan',cut:'Qué puedo cancelar',could:'Podrías ahorrar',used:'Lo uso',rare:'Lo uso poco',hint:'Marca lo que usas poco.'}};
for(const k in MORE)Object.assign(PRO[k],MORE[k]);
// photo of a receipt or document, shrunk so it fits in the phone storage
function photoButton(x){
 if(x.photo)return button('📎 '+p('showPhoto'),()=>overlay('',x.name,close=>{const img=el('img','shot');img.src=x.photo;return[img,button(p('close'),close,'main'),button(p('delPhoto'),()=>{delete x.photo;store();home();})];}),'small');
 if(!pro)return button('🔒 '+p('addPhoto'),proScreen,'small');
 return button('📎 '+p('addPhoto'),()=>{const input=el('input');input.type='file';input.accept='image/*';
  input.onchange=async()=>{const bmp=await createImageBitmap(input.files[0]),k=Math.min(1,900/Math.max(bmp.width,bmp.height)),c=el('canvas');c.width=bmp.width*k;c.height=bmp.height*k;c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
   x.photo=c.toDataURL('image/jpeg',.7);try{store();}catch(e){delete x.photo;store();alert(p('noRoom'));}home();};
  input.click();},'small');}
function limitCard(month){const b=load('budget',null),card=el('div','card');
 const ask=()=>{if(!pro)return proScreen();const v=prompt(p('limitAsk'),b?b.v:'');if(v===null)return;const n=parseFloat(v.replace(',','.'));
  if(n>0)localStorage.budget=JSON.stringify({v:n,cur:b?b.cur:Object.keys(month)[0]||'$'});else if(n===0)localStorage.removeItem('budget');home();};
 if(!pro||!b)return locked(p('limit'),ask);
 const spent=month[b.cur]||0,track=el('span','track'),bar=el('i');bar.style.width=Math.min(100,spent/b.v*100)+'%';if(spent>b.v)bar.style.background='#d33a37';track.append(bar);
 card.append(el('div',null,p('limit')+': '+money(spent,b.cur)+' / '+money(b.v,b.cur)),track,el('div',spent>b.v?'warn':'muted',spent>b.v?p('over')+' '+money(spent-b.v,b.cur):p('left')+' '+money(b.v-spent,b.cur)),button('✎',ask,'small'));return card;}
function cutScreen(){const subs=items.filter(x=>x.type==='sub'&&x.price>0),total={};subs.filter(x=>x.rare).forEach(x=>total[x.cur]=(total[x.cur]||0)+mine(x)*mult[x.per]);
 const nodes=[summary('saved',p('could'),sums(total)+' '+t('perYear')),el('p','muted',p('hint'))];
 for(const x of subs){const c=el('div','card'),r=el('div','row');r.append(el('strong',null,x.name),el('span',null,money(mine(x)*mult[x.per],x.cur)+' '+t('perYear')));
  c.append(r,button((x.rare?'😴 '+p('rare'):'👍 '+p('used')),()=>{x.rare=!x.rare;store();cutScreen();},'small'));
  if(x.rare)c.append(button(t('done').sub,()=>finish(x),'small'));nodes.push(c);}
 screen(p('cut'),...nodes,button(t('back'),home,'main'));}
const SHARE={
en:{gift:'Share and get a month of Pro free',send:'Share the picture',once:'The gift is given once.',got:'A month of Pro is yours!',until:d=>'Pro is a gift until '+d,saved:'I saved',year:'a year',none:'I do not overpay anymore',check:'Check your subscriptions',ranks:['Money watcher','Money guard','Money master'],phone:'The picture was downloaded. The gift works when you share from a phone.'},
ru:{gift:'Поделись и получи месяц Pro в подарок',send:'Поделиться картинкой',once:'Подарок даётся один раз.',got:'Месяц Pro твой!',until:d=>'Pro в подарок до '+d,saved:'Я сберёг',year:'в год',none:'Я больше не переплачиваю',check:'Проверь свои подписки',ranks:['Дозорный денег','Страж денег','Мастер денег'],phone:'Картинка скачана. Подарок даётся, когда делишься с телефона.'},
az:{gift:'Paylaş və bir ay Pro hədiyyə al',send:'Şəkli paylaş',once:'Hədiyyə bir dəfə verilir.',got:'Bir aylıq Pro sənindir!',until:d=>'Pro hədiyyədir, '+d+' tarixinədək',saved:'Qənaət etdim',year:'ildə',none:'Artıq pul ödəmirəm',check:'Abunəliklərini yoxla',ranks:['Pul gözətçisi','Pul keşikçisi','Pul ustası'],phone:'Şəkil yükləndi. Hədiyyə telefondan paylaşanda verilir.'},
tr:{gift:'Paylaş, bir ay Pro hediye al',send:'Resmi paylaş',once:'Hediye bir kez verilir.',got:'Bir aylık Pro senin!',until:d=>'Pro hediyen '+d+' tarihine kadar',saved:'Biriktirdim',year:'yılda',none:'Artık fazla ödemiyorum',check:'Aboneliklerini kontrol et',ranks:['Para gözcüsü','Para bekçisi','Para ustası'],phone:'Resim indirildi. Hediye telefondan paylaşınca verilir.'},
es:{gift:'Comparte y llévate un mes de Pro gratis',send:'Compartir la imagen',once:'El regalo se da una sola vez.',got:'¡Un mes de Pro para ti!',until:d=>'Pro de regalo hasta el '+d,saved:'He ahorrado',year:'al año',none:'Ya no pago de más',check:'Revisa tus suscripciones',ranks:['Vigía del dinero','Guardián del dinero','Maestro del dinero'],phone:'Imagen descargada. El regalo se da al compartir desde el teléfono.'}};
for(const k in SHARE)Object.assign(PRO[k],SHARE[k]);
const SITE='https://bakuqazamat-collab.github.io/dont-lose-money/';
const giftActive=()=>(localStorage.gift||'')>=iso(today());
// story-sized picture people can put on their status
async function card(){const c=el('canvas');c.width=1080;c.height=1920;const g=c.getContext('2d'),total=Object.values(saved).reduce((a,b)=>a+b,0);
 const bg=g.createLinearGradient(0,0,1080,1920);bg.addColorStop(0,'#1f8f63');bg.addColorStop(1,'#06281c');g.fillStyle=bg;g.fillRect(0,0,1080,1920);
 g.globalAlpha=.08;g.strokeStyle='#fff';g.lineWidth=40;for(const[x,y,r]of[[90,260,210],[1010,720,270],[120,1560,290]]){g.beginPath();g.arc(x,y,r,0,7);g.stroke();}g.globalAlpha=1;
 g.textAlign='center';g.textBaseline='middle';
 const write=(text,y,size,color,weight)=>{g.fillStyle=color;do g.font=(weight||700)+' '+size+'px system-ui,sans-serif';while(g.measureText(text).width>980&&(size-=4)>20);g.fillText(text,540,y);};
 const icon=new Image();icon.src='icon-512.png';await icon.decode();g.save();g.beginPath();g.roundRect(420,150,240,240,54);g.clip();g.drawImage(icon,420,150,240,240);g.restore();
 write(t('title'),470,64,'#fff');
 write(total?'🤑':'😎',700,260,'#fff');
 if(total){write(p('saved'),940,80,'#bfffd9');write(sums(saved),1100,190,'#ffd65a',900);write(p('year'),1240,80,'#bfffd9');}
 else write(p('none'),1080,90,'#ffd65a',900);
 const rank=p('ranks')[total>=500?2:total>=100?1:0];g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.roundRect(140,1360,800,130,65);g.fill();write('🏆 '+rank,1428,60,'#fff');
 write(p('check'),1650,62,'#fff');write(SITE.replace('https://','').replace(/\/$/,''),1750,40,'#bfffd9',500);
 return c;}
async function share(){const c=await card(),blob=await new Promise(f=>c.toBlob(f,'image/png')),file=new File([blob],'dont-lose-money.png',{type:'image/png'});
 const preview=el('img','shot story');preview.src=c.toDataURL('image/jpeg',.8);const gift=!localStorage.giftUsed;
 const send=async()=>{if(!(navigator.canShare&&navigator.canShare({files:[file]}))){const a=el('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click();if(gift)alert(p('phone'));return;}
  try{await navigator.share({files:[file],text:p('check')+' '+SITE});}catch(e){return;}
  if(gift)grant();};
 screen(p('send'),preview,...(gift?[el('p',null,'🎁 '+p('gift')+'. '+p('once'))]:[]),button(p('send'),send,'main'),button(t('back'),home));}
function grant(){const d=today();d.setMonth(d.getMonth()+1);localStorage.giftUsed='1';localStorage.gift=iso(d);pro=true;items.push(...pending);pending=[];store();home();
 overlay('🎁',p('got'),close=>[el('p','muted',p('until')(d.toLocaleDateString(lang))),button(t('great'),close,'main')],true);}
const CATS={
en:{arrange:'Arrange categories',remove:'Remove',back2:'Bring back',hiddenNote:'Removed categories keep their records. You can bring them back any time.'},
ru:{arrange:'Настроить разделы',remove:'Убрать',back2:'Вернуть',hiddenNote:'Записи из убранного раздела не стираются. Раздел можно вернуть в любой момент.'},
az:{arrange:'Bölmələri tənzimlə',remove:'Sil',back2:'Qaytar',hiddenNote:'Silinən bölmənin qeydləri itmir. Bölməni istənilən vaxt qaytarmaq olar.'},
tr:{arrange:'Bölümleri düzenle',remove:'Kaldır',back2:'Geri getir',hiddenNote:'Kaldırılan bölümün kayıtları silinmez. İstediğin zaman geri getirebilirsin.'},
es:{arrange:'Ordenar categorías',remove:'Quitar',back2:'Recuperar',hiddenNote:'Los registros de una categoría quitada no se borran. Puedes recuperarla cuando quieras.'}};
for(const k in CATS)Object.assign(PRO[k],CATS[k]);
// order and visibility of categories (Pro); subscriptions are the main screen and always stay
function cats(){const c=(pro&&load('cats',null))||{},order=(c.order||[]).filter(k=>KINDS[k]);for(const k in KINDS)if(!order.includes(k))order.push(k);
 return{order,hidden:(c.hidden||[]).filter(k=>k!=='sub')};}
const shownCats=()=>{const c=cats();return c.order.filter(k=>!c.hidden.includes(k));};
const saveCats=c=>localStorage.cats=JSON.stringify(c);
function unhide(type){const c=cats();if(c.hidden.includes(type)){c.hidden=c.hidden.filter(k=>k!==type);saveCats(c);}}
function arrange(){const c=cats(),rows=c.order.map((k,i)=>{const row=paint(el('div','card item catrow'),k),off=c.hidden.includes(k);
  const move=step=>()=>{[c.order[i],c.order[i+step]]=[c.order[i+step],c.order[i]];saveCats(c);arrange();};
  const up=button('↑',move(-1),'small'),down=button('↓',move(1),'small');up.disabled=!i;down.disabled=i===c.order.length-1;
  row.append(el('strong',off?'muted':null,KINDS[k].i+' '+t('sections')[k]),up,down);
  if(k!=='sub')row.append(button(p(off?'back2':'remove'),()=>{c.hidden=off?c.hidden.filter(x=>x!==k):[...c.hidden,k];saveCats(c);arrange();},'small'));
  return row;});
 screen(p('arrange'),el('p','muted',p('hiddenNote')),...rows,button(t('back'),home,'main'));}
const FIVE={
en:{trial:'Free trial',trialOn:d=>'Free trial: cancel before '+d,note:'Note',noteAsk:'Note (for example, which card pays)',split:'Split',splitAsk:'How many people pay together? (1 = only me)',share:(v,n)=>'Your share: '+v+' of '+n+' people',price:'Change price',priceAsk:'New price',rose:v=>'Price went up, it was '+v,family:'Send the list to family',list:'Our upcoming payments:'},
ru:{trial:'Пробный период',trialOn:d=>'Пробный период: отмени до '+d,note:'Заметка',noteAsk:'Заметка (например, какой картой платишь)',split:'Разделить',splitAsk:'Сколько человек платят вместе? (1 = только я)',share:(v,n)=>'Твоя доля: '+v+' (платят '+n+')',price:'Изменить цену',priceAsk:'Новая цена',rose:v=>'Подорожало, было '+v,family:'Отправить список семье',list:'Наши ближайшие оплаты:'},
az:{trial:'Sınaq müddəti',trialOn:d=>'Sınaq müddəti: '+d+' tarixinədək ləğv et',note:'Qeyd',noteAsk:'Qeyd (məsələn, hansı kartla ödəyirsən)',split:'Bölüş',splitAsk:'Neçə nəfər birlikdə ödəyir? (1 = yalnız mən)',share:(v,n)=>'Sənin payın: '+v+' ('+n+' nəfər)',price:'Qiyməti dəyiş',priceAsk:'Yeni qiymət',rose:v=>'Bahalaşıb, əvvəl '+v+' idi',family:'Siyahını ailəyə göndər',list:'Yaxın ödənişlərimiz:'},
tr:{trial:'Deneme süresi',trialOn:d=>'Deneme süresi: '+d+' tarihinden önce iptal et',note:'Not',noteAsk:'Not (örneğin hangi karttan ödüyorsun)',split:'Paylaş',splitAsk:'Kaç kişi birlikte ödüyor? (1 = sadece ben)',share:(v,n)=>'Senin payın: '+v+' ('+n+' kişi)',price:'Fiyatı değiştir',priceAsk:'Yeni fiyat',rose:v=>'Zam geldi, eskisi '+v,family:'Listeyi aileye gönder',list:'Yaklaşan ödemelerimiz:'},
es:{trial:'Prueba gratis',trialOn:d=>'Prueba gratis: cancela antes del '+d,note:'Nota',noteAsk:'Nota (por ejemplo, con qué tarjeta pagas)',split:'Dividir',splitAsk:'¿Cuántas personas pagan juntas? (1 = solo yo)',share:(v,n)=>'Tu parte: '+v+' (pagan '+n+')',price:'Cambiar precio',priceAsk:'Precio nuevo',rose:v=>'Subió de precio, antes '+v,family:'Enviar la lista a la familia',list:'Nuestros próximos pagos:'}};
for(const k in FIVE)Object.assign(PRO[k],FIVE[k]);
// what this person actually pays when a record is shared
const mine=x=>x.price/(x.split||1);
function extraLines(x,when){const out=[];
 if(x.trial)out.push(el('div','warn',p('trialOn')(when.toLocaleDateString(lang))));
 if(x.was)out.push(el('div','warn','📈 '+p('rose')(money(x.was,x.cur))));
 if(x.split>1)out.push(el('div','muted','👥 '+p('share')(money(mine(x),x.cur),x.split)));
 if(x.type==='loan'&&x.left)out.push(el('div','muted',t('leftLine')(x.left,money(x.price*x.left,x.cur))));
 if(x.note)out.push(el('div','muted','📝 '+x.note));
 return out;}
function extraButtons(x){
 const pb=(icon,key,fn)=>button((pro?icon:'🔒')+' '+p(key),pro?fn:proScreen,'small');
 const ask=(question,now,use)=>{const v=prompt(question,now);if(v===null)return;use(v.trim());store();home();};
 const num=v=>parseFloat(v.replace(',','.'));
 const list=[button('💲 '+p('price'),()=>ask(p('priceAsk'),x.price||'',v=>{const n=num(v);if(!(n>0))return;if(pro){if(x.price>0&&n>x.price)x.was=x.price;else delete x.was;}x.price=n;}),'small')];
 if(x.type==='sub')list.push(pb('🆓','trial',()=>{x.trial=!x.trial;store();home();}),pb('👥','split',()=>ask(p('splitAsk'),x.split||2,v=>{const n=Math.floor(num(v));if(n>1)x.split=n;else delete x.split;})));
 list.push(pb('📝','note',()=>ask(p('noteAsk'),x.note||'',v=>{if(v)x.note=v.slice(0,80);else delete x.note;})));
 return list;}
async function family(){const rows=items.filter(x=>!x.demo||items.every(i=>i.demo)).map(x=>({x,d:due(x).date})).sort((a,b)=>a.d-b.d).map(({x,d})=>d.toLocaleDateString(lang)+' — '+x.name+(x.price?' — '+money(x.price,x.cur):''));
 const text=[p('list'),...rows].join('\n');try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);alert(t('copied'));}}catch(e){}}
const FREE=5;
let pro=localStorage.pro==='1'||giftActive(),pending=load('pending',[]);
if(!pro&&theme!=='plain')setTheme('plain');
const used=()=>items.filter(i=>!i.demo).length;
const p=k=>PRO[lang][k];
function proScreen(){const box=el('div','card welcome'),ul=el('ul','features');p('features').forEach(f=>ul.append(el('li',null,f)));
 box.append(el('div','face','⭐'),el('h1',null,'Pro'),el('p',null,p('price')),ul);if(giftActive())box.append(el('p','muted','🎁 '+p('until')(new Date(localStorage.gift+'T00:00').toLocaleDateString(lang))));
 if(!pro&&pending.length)box.append(el('p','warn',p('full')+'. '+p('waiting')(pending.length)));
 screen(t('title'),box,...(!pro&&!localStorage.giftUsed?[button('🎁 '+p('gift'),share)]:[]),button(p(pro?'off':'on'),()=>pro?proOff():proOn(),pro?'':'main'),button(t('back'),home));}
function proOn(){pro=true;localStorage.pro='1';items.push(...pending);pending=[];store();home();overlay('⭐',p('onTitle'),close=>[button(t('great'),close,'main')],true);}
function proOff(){pro=false;localStorage.removeItem('pro');localStorage.removeItem('gift');setTheme('plain');home();}
const locked=(text,fn)=>button((pro?'':'🔒 ')+text,pro?fn:proScreen);
function allReminders(){const own=items.filter(i=>!i.demo);if(own.length)return calendar(...own);overlay('🗓️',p('demoCal'),close=>[button(t('great'),close,'main')]);}
function report(){const from=today(),end=new Date(from.getFullYear(),from.getMonth()+12,0),months=[],curs=new Set();
 for(let i=0;i<12;i++){const a=new Date(from.getFullYear(),from.getMonth()+i,1),b=new Date(a.getFullYear(),a.getMonth()+1,0),total={};
  for(const x of items)if(x.price>0)for(const d of occurrences(x,a<from?from:a,b)){total[x.cur]=(total[x.cur]||0)+mine(x);curs.add(x.cur);}
  months.push({a,total});}
 const nodes=[summary('saved',t('savedSum'),sums(saved))];
 for(const cur of curs){const box=el('div','card'),max=Math.max(...months.map(m=>m.total[cur]||0));box.append(el('strong',null,p('next12')+' · '+cur));
  for(const m of months){const v=m.total[cur]||0,row=el('div','barrow'),track=el('span','track'),bar=el('i');bar.style.width=v/max*100+'%';track.append(bar);
   row.append(el('span',null,m.a.toLocaleDateString(lang,{month:'short'})),track,el('span',null,v?money(v,cur):'—'));box.append(row);}
  nodes.push(box);}
 const subs=items.filter(x=>x.type==='sub'&&x.price>0).sort((a,b)=>b.price*mult[b.per]-a.price*mult[a.per]);
 if(subs.length){const box=el('div','card');box.append(el('strong',null,p('bySub')));subs.forEach(x=>{const row=el('div','row');row.append(el('span',null,x.name),el('span',null,money(mine(x)*mult[x.per],x.cur)));box.append(row);});nodes.push(box);}
 screen(p('report'),...nodes,button(t('back'),home,'main'));}
// sample records so the screens can be tried out
function examples(){const at=n=>{const d=today();d.setDate(d.getDate()+n);return iso(d);},make=(type,name,price,days)=>({type,name,price,cur:'$',per:'month',date:at(days),demo:true});
 const out=[['Netflix',9.99,3],['Spotify',5.99,8],['iCloud',0.99,12],['ChatGPT',20,19],['YouTube Premium',8.49,25]].map(([n,v,d])=>make('sub',n,v,d));
 for(const[type,prices,days]of[['loan',[250,60,180],[3,14,24]],['bill',[30,50,18,25,12],[2,6,11,17,27]],['ret',[79,45,120,39,150],[1,4,9,13,21]],['war',[600,900,450,500,380],[15,40,75,130,220]],['doc',[0,0,180,95,60],[20,55,90,160,300]]])
  (type==='loan'?t('loanNames'):p('names')[type]).split(',').forEach((n,i)=>out.push(make(type,n,prices[i],days[i])));
 return out;}
function picker(){const row=el('div','themes');for(const k of Object.keys(THEMES)){const lock=!pro&&k!=='plain',b=button(lock?'🔒':'',()=>{if(lock)return proScreen();setTheme(k);home();},'dot');b.style.background=THEMES[k].color;b.setAttribute('aria-label',t('themes')[k]);b.setAttribute('aria-pressed',k===theme);row.append(b);}row.append(el('span','muted',t('themes')[theme]));return row;}
function store(){localStorage.pending=JSON.stringify(pending);localStorage.items=JSON.stringify(items);localStorage.saved=JSON.stringify(saved);}
function summary(cls,label,value){const c=el('div','card '+cls);c.append(el('div',null,label),el('div','big',value));return c;}
let filter='sub',view='list',shown=null,picked=null,opened=null;
function tabs(){const row=el('div','tabs');for(const[v,k]of[['list','listTab'],['cal','calTab']]){const b=button(t(k),()=>{view=v;home();});b.setAttribute('aria-pressed',view===v);row.append(b);}row.append(button(pro?'⭐ Pro ✓':'⭐ Pro',proScreen,'probtn'));return row;}
// all dates of one record between two days
function occurrences(x,from,to){const base=new Date(x.date+'T00:00');if(x.type==='loan'){const out=[];for(let i=0;!x.left||i<x.left;i++){const d=addMonths(base,i,x.day);if(d>to)break;if(d>=from)out.push(d);}return out;}if(x.type!=='sub')return base>=from&&base<=to?[base]:[];
 const out=[];for(let i=0;;i++){const d=new Date(base);if(x.per==='week')d.setDate(d.getDate()+7*i);else{const day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+(x.per==='year'?12:1)*i);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));}
  if(d>to)return out;if(d>=from)out.push(d);}}
function monthView(){const now=today();if(!shown)shown=new Date(now.getFullYear(),now.getMonth(),1);
 const y=shown.getFullYear(),m=shown.getMonth(),last=new Date(y,m+1,0),days={},total={};
 for(const x of items)for(const d of occurrences(x,shown,last)){(days[d.getDate()]??=[]).push(x);if(x.price>0)total[x.cur]=(total[x.cur]||0)+mine(x);}
 const sel=picked??(now.getFullYear()===y&&now.getMonth()===m?now.getDate():+Object.keys(days)[0]||1);
 const go=step=>{shown=new Date(y,m+step,1);picked=null;home();};
 const box=el('div','card'),head=el('div','calhead'),grid=el('div','grid');
 head.append(button('‹',()=>go(-1),'arrow'),el('strong',null,shown.toLocaleDateString(lang,{month:'long',year:'numeric'})),button('›',()=>go(1),'arrow'));
 for(let i=1;i<=7;i++)grid.append(el('span','wd',new Date(2024,0,i).toLocaleDateString(lang,{weekday:'short'})));
 for(let i=(shown.getDay()+6)%7;i>0;i--)grid.append(el('span'));
 for(let d=1;d<=last.getDate();d++){const list=days[d]||[],b=button(String(d),()=>{picked=d;home();},'day');
  if(list.length){paint(b,list[0].type);b.classList.add('has');const marks=el('span','marks');list.slice(0,3).forEach(x=>marks.append(paint(el('i'),x.type)));b.append(marks);}
  if(now.getTime()===new Date(y,m,d).getTime())b.classList.add('now');b.setAttribute('aria-pressed',d===sel);grid.append(b);}
 box.append(head,grid);
 const sum=summary('cost',t('monthSum'),sums(total)),nodes=[box,sum,el('p','muted',new Date(y,m,sel).toLocaleDateString(lang,{day:'numeric',month:'long'}))];
 for(const x of days[sel]||[]){const c=paint(el('div','card item'),x.type),r=el('div','row'),left=el('div');
  left.append(el('strong',null,x.name),el('div','muted',t('types')[x.type]));r.append(left,el('div',null,x.price?money(x.price,x.cur):''));c.append(r);nodes.push(c);}
 if(!days[sel])nodes.push(el('p','muted',t('noDay')));
 return nodes;}
function home(){
 if(view==='cal')return screen(t('title'),tabs(),...monthView(),button(t('shot'),()=>file.click(),'main'),button(t('manual'),()=>form({})));
 const list=items.map(x=>({x,n:due(x)})).sort((a,b)=>a.n.date-b.n.date);
 const risk={};list.filter(i=>(i.x.type==='loan'||i.x.type==='sub'&&i.n.days>=0)&&i.n.days<=30&&i.x.price>0).forEach(i=>risk[i.x.cur]=(risk[i.x.cur]||0)+mine(i.x));
 const hero=summary('saved hero',t('savedSum'),sums(saved)),left=el('div'),total=Object.values(saved).reduce((a,b)=>a+b,0);
 left.append(...hero.childNodes);if(total>0)left.append(el('div','muted',p('savedNote')));hero.append(left,el('div','pig',total>=500?'🏆':total>=100?'💰':total>0?THEMES[theme].face:'💵'));
 const nodes=[picker(),hero];
 if(list.length){if(!localStorage.giftUsed&&!pro)nodes.push(button('🎁 '+p('gift'),share));else if(Object.keys(saved).length)nodes.push(button(t('share'),share));}
 const year={},month={};list.filter(i=>i.x.type==='sub').forEach(i=>{const v=mine(i.x)*mult[i.x.per];year[i.x.cur]=(year[i.x.cur]||0)+v;month[i.x.cur]=(month[i.x.cur]||0)+v/12;});
 if(Object.keys(year).length){const c=summary('cost',t('cost'),sums(year)+' '+t('perYear'));c.append(el('div','muted',sums(month)+' '+t('perMonth')));nodes.push(c);}
 nodes.push(summary('risk',t('riskSum'),sums(risk)));
 if(!list.length)nodes.push(el('p','muted',t('empty')));
 const tiles=el('div','tiles');
 if(!shownCats().includes(filter))filter='sub';tiles.style.gridTemplateColumns='repeat('+shownCats().length+',1fr)';
 for(const k of shownCats()){const count=list.filter(i=>i.x.type===k).length,tile=paint(button(KINDS[k].i,()=>{filter=k;home();},'tile'+(filter!==k?' off':'')),k);tile.title=t('sections')[k];tile.setAttribute('aria-label',t('sections')[k]);tile.setAttribute('aria-pressed',filter===k);tile.append(el('b',null,count));tiles.append(tile);}
 nodes.splice(1,0,tiles);
 if(filter!=='sub'){nodes.length=2;if(!list.some(i=>i.x.type===filter))nodes.push(paint(el('div','sec'),filter),el('p','muted',t('none'))),nodes[2].append(el('span',null,KINDS[filter].i+' '+t('sections')[filter]));}
 for(const k of shownCats()){const group=list.filter(i=>i.x.type===k);if(!group.length||filter!==k)continue;
 const total={};group.forEach(i=>{if(i.x.price>0)total[i.x.cur]=(total[i.x.cur]||0)+mine(i.x);});
 const head=paint(el('div','sec'),k);head.append(el('span',null,KINDS[k].i+' '+t('sections')[k]),el('span',null,Object.keys(total).length?sums(total):''));nodes.push(head);
 for(const{x,n}of group){const c=paint(el('div','card item'),k),r=el('div','row'),left=el('div');
  const when=n.days<0?t('late')(-n.days):n.days?t('inDays')(n.days):t('today');
  const head2=el('div','name');head2.append(el('span','letter',[...x.name][0].toUpperCase()),el('strong',null,x.name));left.append(head2,el('div',n.days<=LEAD[x.type]?'muted warn':'muted',t('types')[x.type]+' · '+when+' · '+n.date.toLocaleDateString(lang)));
  r.append(left,el('div',null,x.price?money(x.price,x.cur)+(x.type==='sub'?' / '+t(x.per):''):''));
  r.classList.add('tap');r.tabIndex=0;r.setAttribute('role','button');r.setAttribute('aria-expanded',opened===x);
  r.onclick=()=>{opened=opened===x?null:x;home();};r.onkeydown=e=>{if(e.key==='Enter')r.onclick();};
  left.append(...extraLines(x,n.date));
  r.lastChild.append(el('div','chev',opened===x?'▴':'▾'));c.append(r);
  if(opened!==x){nodes.push(c);continue;}
  c.append(button(t('done')[x.type],()=>finish(x),'small'),button(t('cal'),()=>calendar(x),'small'));
  if(x.type==='sub')c.append(button(t('how'),()=>cancel(x),'small'),button(t('toggle'),()=>{x.per={month:'year',year:'week',week:'month'}[x.per];store();home();},'small'));
  c.append(...extraButtons(x),photoButton(x),button(t('del'),()=>{items=items.filter(i=>i!==x);store();home();},'small'));nodes.push(c);}}
 if(list.length&&filter==='sub')nodes.push(limitCard(month),locked(p('cut'),cutScreen),locked(p('allCal'),allReminders),locked(p('family'),family),locked(p('report'),report));
 if(filter==='sub')nodes.push(locked(p('arrange'),arrange));
 const hasDemo=items.some(i=>i.demo);nodes.push(button(p(hasDemo?'noDemo':'demo'),()=>{items=hasDemo?items.filter(i=>!i.demo):items.concat(examples());store();home();}));
 nodes.push(...(filter==='sub'?[el('p','muted',t('how2')),subsLink('btn')]:[]),button(t('shot'),()=>file.click(),'main'),button(t('manual'),()=>form({})));
 screen(t('title'),tabs(),...nodes);}

// one month of a loan is paid: move to the next one, remove after the last
function payLoan(x){const before={...x};opened=null;
 if(x.left===1)items=items.filter(i=>i!==x);else{if(x.left)x.left--;x.day=x.day||new Date(x.date+'T00:00').getDate();x.date=iso(addMonths(new Date(x.date+'T00:00'),1,x.day));}
 store();home();
 overlay(THEMES[theme].face,t(before.left===1?'closed':'nice'),close=>[...(before.left===1?[]:[el('p','muted',x.name+' · '+new Date(x.date+'T00:00').toLocaleDateString(lang))]),button(t('great'),close,'main'),button(t('undo'),()=>{if(before.left===1)items.push(before);else{Object.assign(x,before);if(!before.day)delete x.day;}store();home();})],before.left===1);}
function finish(x){if(x.type==='loan')return payLoan(x);const value=x.type==='doc'?0:mine(x)*(x.type==='sub'?mult[x.per]:1);
 if(value&&!x.demo)saved[x.cur]=(saved[x.cur]||0)+value;items=items.filter(i=>i!==x);store();home();
 overlay(THEMES[theme].face,t(value?'hooray':'nice'),close=>{const list=[];
  if(value){const big=el('div','big'),num=el('span');big.append(num);countUp(num,value,x.cur);list.push(big);
   if(x.type==='sub'){big.append(' '+t('perYear'));list.push(el('p','muted',x.name+': '+money(mine(x),x.cur)+' / '+t(x.per)+' × '+mult[x.per]));}
   if(x.demo)list.push(el('p','muted',p('demoNote')));else list.push(button(t('share'),share));}
  list.push(button(t('great'),close,'main'));return list;},true);}
const MONTHS=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
function findDate(text){
 const make=(y,m,d)=>{const x=new Date(y,m,d);return x.getMonth()===m?iso(x):'';};
 let m;
 if(m=text.match(/\b(20\d\d)-(\d\d)-(\d\d)\b/))return make(+m[1],m[2]-1,+m[3]);
 if(m=text.match(/\b(\d{1,2})\.(\d{1,2})\.(20\d\d)\b/))return make(+m[3],m[2]-1,+m[1]);
 if(m=text.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? (\d{1,2}),? (20\d\d)/i))return make(+m[3],MONTHS.indexOf(m[1].toLowerCase()),+m[2]);
 if(m=text.match(/\b(\d{1,2}) (jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.? (20\d\d)/i))return make(+m[3],MONTHS.indexOf(m[2].toLowerCase()),+m[1]);
 if(m=text.match(/(\d{1,4})[\s-]*(?:days?|дн|день|дня|дней|gün|días?)/i)){const x=today();x.setDate(x.getDate()+ +m[1]);return iso(x);}
 return listDate(text);}
function parse(text){
 const lines=text.split('\n').map(x=>x.trim()).filter(x=>x.length>1);
 const out={name:(lines[0]||'').slice(0,40),date:findDate(text)};
 out.type=/\bloan\b|mortgage|installment|кредит(?!н\S* карт)|рассрочк|ипотек|kredit(?!\s?kart)|ipoteka|taksit|pr[ée]stamo|hipoteca/i.test(text)?'loan':/штраф|\bfine\b|penalty|c[əe]rim[əe]|trafik cezas|\bmulta\b/i.test(text)?'bill':/warranty|guarantee|гаранти|zəmanət|garant/i.test(text)?'war':/passport|insurance|policy|licen[cs]e|паспорт|страхов|удостоверен|pasport|sığorta|sigorta|ehliyet|pasaporte|\bseguro\b/i.test(text)?'doc':/return|refund|возврат|вернуть|qaytar|\biade\b|devoluci/i.test(text)?'ret':/subscri|trial|per (week|month|year)|\/(wk|mo|yr)|подписк|пробн|abunə|abonelik|suscrip|deneme|sınaq|prueba/i.test(text)?'sub':/invoice|bill|fine|due|счет|счёт|штраф|оплатить/i.test(text)?'bill':'sub';
 const m=text.match(/([$€£₽₼₺])\s?(\d+(?:[.,]\d{1,2})?)/)||text.match(/(\d+(?:[.,]\d{1,2})?)\s?([$€£₽₼₺]|USD|EUR|AZN|RUB|TRY|TL|руб|манат)/i);
 if(m){const first=isNaN(m[1][0]);out.cur=(first?m[1]:m[2]).toUpperCase().replace('РУБ','₽').replace('МАНАТ','AZN');out.price=parseFloat((first?m[2]:m[1]).replace(',','.'));
  const near=text.slice(m.index,m.index+60);out.per=/week|wk|нед/i.test(near)?'week':/year|yr|annual|год/i.test(near)?'year':'month';}
 return out;}
file.onchange=()=>{const files=[...file.files];file.value='';if(files.length)read(files);};
async function prepare(img){
 const bmp=await createImageBitmap(img),c=el('canvas');c.width=bmp.width;c.height=bmp.height;const g=c.getContext('2d');g.drawImage(bmp,0,0);
 const data=g.getImageData(0,0,c.width,c.height),px=data.data;let sum=0;for(let i=0;i<px.length;i+=4)sum+=px[i]*.3+px[i+1]*.59+px[i+2]*.11;
 const dark=sum/(px.length/4)<110;for(let i=0;i<px.length;i+=4){let v=px[i]*.3+px[i+1]*.59+px[i+2]*.11;if(dark)v=255-v;px[i]=px[i+1]=px[i+2]=v;}
 g.putImageData(data,0,0);return c;}
const DEAD=/ист[её]к|истекае|окончил|отмен[её]н|expire|cancell?ed|bitib|bitdi|ləğv edil|süresi dol|sona erdi|iptal edil|caducad|caducó|venció|cancelad|expirad|expiró/i,RENEW=/возобнов|продл[ия]|следующ|спиш|заканчивается|renew|next billing|trial ends|yenilən|növbəti|yenilen|sonraki|renueva|renovará|próximo|se cobra/i;
const HEADER=/^(активн|неактивн|подписки|active|inactive|subscriptions|activas|inactiv|suscripciones|aktivlər|qeyri|abunəliklər|aktif|etkin|abonelikler)/i;
const STEMS=['янв|jan|yan|oca|ene','фев|feb|fev|şub','мар|mar','апр|apr|nis|abr','мая|май|may','июн|jun|iyn|iyun|haz','июл|jul|iyl|iyul|tem','авг|aug|avq|ağu|ago','сен|sep|sen|eyl','окт|oct|okt|eki','ноя|nov|noy|kas','дек|dec|dek|ara|dic'];
function listDate(text){
 const word='('+STEMS.join('|')+')';let m,day,name;text=text.replace(/[^\p{L}\d ]+/gu,' ').replace(/\s+/g,' ');
 if(m=text.match(new RegExp('(\\d{1,2})\\s*(?:de\\s+)?'+word,'iu'))){day=+m[1];name=m[2];}
 else if(m=text.match(new RegExp(word+'\\p{L}*\\s+(\\d{1,2})','iu'))){day=+m[2];name=m[1];}
 else return'';
 const month=STEMS.findIndex(x=>x.split('|').includes(name.toLowerCase()));
 const d=new Date(today().getFullYear(),month,day);if(d<today())d.setFullYear(d.getFullYear()+1);
 return d.getMonth()===month?iso(d):'';}
function parseList(lines,width){
 const rows=lines.map(l=>{const words=l.words.filter(w=>w.bbox.x0>=width*.17);
  const right=words.filter(w=>w.bbox.x0>=width*.65).map(w=>w.text).join(' ');
  const price=right.match(/\d+[.,]\d{2}/);
  return{price:price?parseFloat(price[0].replace(',','.')):0,cur:/€/.test(right)?'€':/₽|руб/i.test(right)?'₽':/₼|AZN/i.test(right)?'₼':/£/.test(right)?'£':/₺|TL\b/.test(right)?'₺':'$',
   text:words.filter(w=>!price||w.bbox.x0<width*.65).map(w=>w.text).join(' ').replace(/[>›]\s*$/,'').trim()};});
 const found=[];let dead=0,from=0;
 rows.forEach((row,i)=>{
  const isDead=DEAD.test(row.text);if(!isDead&&!RENEW.test(row.text))return;
  const block=rows.slice(from,i).filter(r=>r.text.length>1&&!HEADER.test(r.text)).slice(-2);
  const next=rows[i+1],wraps=next&&next.text.split(' ').length<=2&&new RegExp('^\\d{0,2}\\s*('+STEMS.join('|')+')','i').test(next.text);
  from=i+(wraps?2:1);
  if(isDead){dead++;return;}
  if(!block.length)return;
  const priced=[...rows.slice(Math.max(0,i-3),i+1),wraps?next:null].find(r=>r&&r.price);
  found.push({type:'sub',name:block[0].text.slice(0,40),price:priced?priced.price:0,cur:priced?priced.cur:'$',per:'month',date:listDate(row.text+' '+(next?next.text:''))});});
 return{found:found.filter(x=>x.date),dead};}
async function read(images){
 if(!Array.isArray(images))images=[images];
 screen(t('title'),el('p',null,t('reading')));
 try{const found=[];let dead=0,single;
  const worker=await Tesseract.createWorker(['eng','rus',...({az:['aze'],tr:['tur'],es:['spa']}[lang]||[])],1,{workerPath:'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js',corePath:'https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1'});
  for(const img of images){const canvas=await prepare(img),{data}=await worker.recognize(canvas);const list=parseList(data.lines,canvas.width);
   if(list.found.length||list.dead){found.push(...list.found);dead+=list.dead;}else single=parse(data.text);}
  await worker.terminate();
  if(single&&single.name&&single.date&&single.date>=iso(today())&&(single.price>0||single.type==='doc'||single.type==='war')){found.push({type:single.type,name:single.name,price:single.price||0,cur:single.cur||'$',per:single.per||'month',date:single.date});single=null;}
  if(found.length||dead)return added(found,dead);
  form(single||{},t('fail'));}
 catch(e){form({},t('fail'));}}
function added(found,dead){
 const before=items.slice(),beforePending=pending.slice(),kept=[],held=[];
 for(const x of found){const i=items.findIndex(y=>!y.demo&&y.type===x.type&&y.name===x.name);
  if(i>=0){if(pro&&items[i].price>0&&x.price>items[i].price)x.was=items[i].price;items[i]={...items[i],...x};kept.push(x);}else if(pro||used()<FREE){items.push(x);kept.push(x);}else{held.push(x);hold(x);}}
 kept.forEach(x=>unhide(x.type));if(kept.length)filter=kept[0].type;store();home();
 overlay(kept.length||held.length?THEMES[theme].face:'👌',kept.length?t('found')(kept.length):held.length?p('full'):t('noActive'),close=>{
  const rows=kept.map(x=>el('p',null,KINDS[x.type].i+' '+x.name+(x.price?' · '+money(x.price,x.cur):'')+' · '+due(x).date.toLocaleDateString(lang)));
  if(kept.some(x=>x.type==='sub'))rows.push(el('p','muted',t('monthly')));
  if(dead)rows.push(el('p','muted',t('skipped')(dead)));
  if(held.length)rows.push(el('p','warn',p('waiting')(held.length)),button(p('see'),proScreen));
  rows.push(button(t('great'),close,'main'));
  if(kept.length)rows.push(button(t('undo'),()=>{items=before;pending=beforePending;store();home();}));
  return rows;},kept.length>0);}
function hold(x){pending=pending.filter(y=>!(y.type===x.type&&y.name===x.name));pending.push(x);}
function form(d,note){
 const box=el('div','card');
 const field=(label,input)=>{const l=el('label',null,label);box.append(l,input);input.label=l;return input;};
 const inp=(type,v)=>{const i=el('input');i.type=type;i.value=v??'';if(type==='number'){i.min=0;i.step='any';}return i;};
 const sel=(opts,v)=>{const s=el('select');opts.forEach(([val,txt])=>{const o=el('option',null,txt);o.value=val;s.append(o);});s.value=v;return s;};
 const type=field(t('type'),sel(Object.entries(t('types')),d.type||'sub'));
 const name=field(t('name'),inp('text',d.name));
 const price=field(t('price'),inp('number',d.price));
 const cur=field(t('cur'),sel(['$','€','£','₽','₼','₺','USD','EUR','AZN','RUB','TRY','TL'].map(c=>[c,c]),d.cur||'$'));
 const per=field(t('per'),sel(['week','month','year'].map(k=>[k,t(k)]),d.per||'month'));
 const date=field(t('date'),inp('date',d.date));
 const left=field(t('leftAsk'),inp('number',d.left));
 const upd=()=>{per.hidden=per.label.hidden=type.value!=='sub';left.hidden=left.label.hidden=type.value!=='loan';};type.onchange=upd;upd();
 const err=el('p','warn',note||'');
 screen(t('check'),box,err,button(t('save'),()=>{
  const amount=+price.value||0;
  if(!name.value.trim()||!date.value||date.value<iso(today())||((type.value==='sub'||type.value==='loan')&&amount<=0)){err.textContent=t('need');return;}
  const item={type:type.value,name:name.value.trim(),price:Math.max(amount,0),cur:cur.value,per:per.value,date:date.value};if(item.type==='loan'){item.per='month';item.day=new Date(item.date+'T00:00').getDate();const n=Math.floor(+left.value);if(n>0)item.left=n;}if(!pro&&used()>=FREE){hold(item);store();return proScreen();}items.push(item);unhide(item.type);filter=item.type;store();home();
  overlay('⏰',t('saveOk'),close=>[el('p','muted',t('saveHint')),button(t('cal'),()=>{calendar(item);close();},'main'),button(t('later'),close)]);},'main'),button(t('back'),home));}
function events(x){const base=new Date(x.date+'T00:00'),dates=x.type==='loan'?Array.from({length:Math.min(x.left||12,12)},(_,i)=>addMonths(base,i,x.day)):[due(x).date];
 const days=new Set((x.trial?[3,1]:pro?[7,1]:[LEAD[x.type]]).flatMap(lead=>dates.map(date=>{const d=new Date(date);d.setDate(d.getDate()-lead);return iso(d<today()?today():d);})));
 const title=t('remind')[x.type](x.name).replace(/([,;\\])/g,'\\$1');
 return[...days].flatMap(day=>['BEGIN:VEVENT','UID:'+Date.now()+Math.random().toString(36).slice(2)+'@dontlosemoney','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d{3}/g,''),'DTSTART:'+day.replaceAll('-','')+'T100000','DURATION:PT15M','SUMMARY:'+title,'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:'+title,'END:VALARM','END:VEVENT']);}
const ics=list=>['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//DontLoseMoney//EN',...list.flatMap(events),'END:VCALENDAR'].join('\r\n');
function calendar(...list){const a=el('a');a.href=URL.createObjectURL(new Blob([ics(list)],{type:'text/calendar'}));a.download='reminder.ics';a.click();}
function subsLink(cls){const a=el('a',cls,t('open'));a.href=/android/i.test(navigator.userAgent)?'https://play.google.com/store/account/subscriptions':'https://apps.apple.com/account/subscriptions';a.target='_blank';a.rel='noopener';return a;}
function cancel(x){
 const android=/android/i.test(navigator.userAgent),box=el('div','card'),ol=el('ol');(android?t('and'):t('ios')).forEach(s=>ol.append(el('li',null,s)));box.append(ol,el('div','muted',t('site')));
 const link=subsLink('btn main');
 screen(t('how')+': '+x.name,box,link,button(t('done').sub,()=>finish(x)),button(t('back'),home));}
localStorage.seen||items.length?home():welcome();
