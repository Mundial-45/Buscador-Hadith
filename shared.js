const LS={g(k,d){try{return localStorage.getItem(k)??d}catch(e){return d}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const BOOKS=[
  {k:'bukhari',ar:'صحيح البخاري',n:{es:'Sahih al-Bujari',fr:'Sahih al-Boukhari',en:'Sahih al-Bukhari',ar:'صحيح البخاري'},c:7580,ch:97,ic:'📗'},
  {k:'muslim',ar:'صحيح مسلم',n:{es:'Sahih Muslim',fr:'Sahih Muslim',en:'Sahih Muslim',ar:'صحيح مسلم'},c:7360,ch:57,ic:'📘'},
  {k:'dawud',ar:'سنن أبي داود',n:{es:'Sunan Abu Dawud',fr:'Sunan Abou Daoud',en:'Sunan Abu Dawud',ar:'سنن أبي داود'},c:5272,ch:43,ic:'📙'},
  {k:'tirmidhi',ar:'جامع الترمذي',n:{es:'Yami at-Tirmidhi',fr:'Jami at-Tirmidhi',en:"Jami' at-Tirmidhi",ar:'جامع الترمذي'},c:3924,ch:49,ic:'📕'},
  {k:'nasai',ar:'سنن النسائي',n:{es:"Sunan an-Nasa'i",fr:"Sunan an-Nasa'i",en:"Sunan an-Nasa'i",ar:'سنن النسائي'},c:5679,ch:51,ic:'📓'},
  {k:'majah',ar:'سنن ابن ماجه',n:{es:'Sunan Ibn Maja',fr:'Sunan Ibn Maja',en:'Sunan Ibn Majah',ar:'سنن ابن ماجه'},c:4338,ch:38,ic:'📔'},
  {k:'malik',ar:'موطأ مالك',n:{es:'Muwatta de Malik',fr:'Muwatta de Malik',en:"Muwatta Malik",ar:'موطأ مالك'},c:1829,ch:61,ic:'📒'},
 {k:'ahmad',ar:'مسند أحمد',n:{es:'Musnad de Ahmad (parcial)',fr:'Musnad d’Ahmad (partiel)',en:'Musnad Ahmad (partial)',ar:'مسند أحمد'},c:1374,ch:8,ic:'🗂️'},
 {k:'darimi',ar:'سنن الدارمي',n:{es:'Sunan ad-Darimi',fr:'Sunan ad-Darimi',en:'Sunan ad-Darimi',ar:'سنن الدارمي'},c:3406,ch:24,ic:'📜'},
 {k:'riyad',ar:'رياض الصالحين',n:{es:'Riyad as-Salihin',fr:'Riyad as-Salihin',en:'Riyad as-Salihin',ar:'رياض الصالحين'},c:1896,ch:20,ic:'🌿'},
 {k:'adab',ar:'الأدب المفرد',n:{es:'Al-Adab al-Mufrad',fr:'Al-Adab al-Moufrad',en:'Al-Adab Al-Mufrad',ar:'الأدب المفرد'},c:1326,ch:57,ic:'🤝'},
 {k:'bulugh',ar:'بلوغ المرام',n:{es:'Bulugh al-Maram',fr:'Boulough al-Maram',en:'Bulugh al-Maram',ar:'بلوغ المرام'},c:1767,ch:16,ic:'⚖️'},
 {k:'mishkat',ar:'مشكاة المصابيح',n:{es:'Mishkat al-Masabih (parcial)',fr:'Michkat al-Masabih (partiel)',en:'Mishkat al-Masabih (partial)',ar:'مشكاة المصابيح'},c:4428,ch:25,ic:'🕯️'},
 {k:'shamail',ar:'الشمائل المحمدية',n:{es:'Ash-Shama’il al-Muhammadiyya',fr:'Ash-Shama’il al-Muhammadiyya',en:'Ash-Shama’il al-Muhammadiyya',ar:'الشمائل المحمدية'},c:402,ch:57,ic:'🌙'},
  {k:'nawawi',ar:'الأربعون النووية',n:{es:'Los 40 de an-Nawawi',fr:'Les 40 de an-Nawawi',en:"An-Nawawi's 40",ar:'الأربعون النووية'},c:42,ch:1,ic:'📖'},
  {k:'qudsi',ar:'الأحاديث القدسية',n:{es:'Los 40 hadices qudsi',fr:'Les 40 hadiths qudsi',en:'40 Hadith Qudsi',ar:'الأحاديث القدسية'},c:40,ch:1,ic:'✨'},
  {k:'dehlawi',ar:'أربعون الدهلوي',n:{es:'Los 40 de Shah Waliullah',fr:'Les 40 de Shah Waliullah',en:"Shah Waliullah's 40",ar:'أربعون ولي الله الدهلوي'},c:40,ch:1,ic:'📚'}];
const T={
 es:{app:'Hadices',home:'Inicio',search:'Buscador de hadices',searchSub:'Busca por palabras y compara tu texto con los libros',hadiths:'hadices',chapters:'capítulos',chapter:'Capítulo',loading:'Cargando…',soon:'Traducción al español: próximamente. Por ahora: árabe, inglés y francés.',trLabel:'Traducción',en:'Inglés',fr:'Francés',enfr:'Inglés + francés',no:'Solo árabe',gAll:'Grado: todos',sahih:'Sahih',hasan:'Hasan',daif:'Daif',num:'Nº hadiz',go:'Ir',noNum:'No existe ese número en este libro.',prev:'Capítulo anterior',next:'Capítulo siguiente',copy:'Copiar árabe',noFr:'Traducción francesa no disponible.',nofilter:'Sin hadices con ese filtro.',inCh:'hadices en este capítulo',ofN:'de',chLabel:'Capítulos',noChapTr:'Los títulos de capítulo están en inglés.',settings:'Ajustes de lectura',font:'Letra'},
 ar:{app:'الأحاديث',home:'الرئيسية',search:'البحث في الأحاديث',searchSub:'ابحث بالكلمات وقارن نصّك بالكتب',hadiths:'حديث',chapters:'باب',chapter:'الباب',loading:'جارٍ التحميل…',soon:'الترجمة الإسبانية: قريبًا. حاليًا: العربية والإنجليزية والفرنسية.',trLabel:'الترجمة',en:'الإنجليزية',fr:'الفرنسية',enfr:'الإنجليزية + الفرنسية',no:'العربية فقط',gAll:'الدرجة: الكل',sahih:'صحيح',hasan:'حسن',daif:'ضعيف',num:'رقم الحديث',go:'اذهب',noNum:'لا يوجد هذا الرقم في هذا الكتاب.',prev:'الباب السابق',next:'الباب التالي',copy:'نسخ النص',noFr:'الترجمة الفرنسية غير متوفرة.',nofilter:'لا توجد أحاديث بهذا التصفية.',inCh:'حديثًا في هذا الباب',ofN:'من',chLabel:'الأبواب',noChapTr:'عناوين الأبواب بالإنجليزية.',settings:'إعدادات القراءة',font:'الخط'},
 fr:{app:'Hadiths',home:'Accueil',search:'Recherche de hadiths',searchSub:'Cherchez par mots et comparez votre texte aux livres',hadiths:'hadiths',chapters:'chapitres',chapter:'Chapitre',loading:'Chargement…',soon:'Traduction espagnole : bientôt. Pour l’instant : arabe, anglais et français.',trLabel:'Traduction',en:'Anglais',fr:'Français',enfr:'Anglais + français',no:'Arabe seul',gAll:'Degré : tous',sahih:'Sahih',hasan:'Hasan',daif:'Daïf',num:'N° du hadith',go:'Aller',noNum:'Ce numéro n’existe pas dans ce livre.',prev:'Chapitre précédent',next:'Chapitre suivant',copy:'Copier l’arabe',noFr:'Traduction française indisponible.',nofilter:'Aucun hadith avec ce filtre.',inCh:'hadiths dans ce chapitre',ofN:'sur',chLabel:'Chapitres',noChapTr:'Les titres de chapitre sont en anglais.',settings:'Réglages de lecture',font:'Police'},
 en:{app:'Hadith',home:'Home',search:'Hadith search',searchSub:'Search by words and compare your text with the books',hadiths:'hadiths',chapters:'chapters',chapter:'Chapter',loading:'Loading…',soon:'Spanish translation: coming soon. For now: Arabic, English and French.',trLabel:'Translation',en:'English',fr:'French',enfr:'English + French',no:'Arabic only',gAll:'Grade: all',sahih:'Sahih',hasan:'Hasan',daif:'Daif',num:'Hadith no.',go:'Go',noNum:'That number does not exist in this book.',prev:'Previous chapter',next:'Next chapter',copy:'Copy Arabic',noFr:'French translation not available.',nofilter:'No hadiths match this filter.',inCh:'hadiths in this chapter',ofN:'of',chLabel:'Chapters',noChapTr:'Chapter titles are in English.',settings:'Reading settings',font:'Font'}};
let LANG=LS.g('lang','');
if(!['ar','fr','en'].includes(LANG)){const nl=(navigator.language||'en').slice(0,2);LANG='ar'}
function t(k){return (T[LANG]&&T[LANG][k])||T.es[k]||k}
function bn(b){return b.n[LANG]||b.n.es}
function applyTheme(){document.body.classList.toggle('dark',LS.g('dk','0')==='1')}
function applyLang(){document.documentElement.lang=LANG;document.body.dir=LANG==='ar'?'rtl':'ltr'}
function topbar(title,back){
 const d=document.createElement('div');d.className='top';
 d.innerHTML=(back?`<button class="back" id="bk" title="${t('home')}">${LANG==='ar'?'→':'←'}</button>`:'')+`<h1 id="ttl">${title}</h1><button id="dkb" title="☾">🌙</button><select id="lg"><option value="ar">AR</option><option value="fr">FR</option><option value="en">EN</option></select>`;
 document.body.prepend(d);
 d.querySelector('#lg').value=LANG;
 d.querySelector('#lg').onchange=e=>{LS.s('lang',e.target.value);location.reload()};
 d.querySelector('#dkb').onclick=()=>{LS.s('dk',LS.g('dk','0')==='1'?'0':'1');applyTheme()};
 if(back)d.querySelector('#bk').onclick=back;
}
applyTheme();applyLang();
