/* Lumina Scripturii – site.js (făcut din schița V1, 19.12) */

// Lumina Scripturii – cărțile, textele RO/EN, filmele (din date.js) și drumul între pagini.
const VT = [
 ["facerea","Facerea (Geneza)","Genesis",50],["iesirea","Ieșirea (Exodul)","Exodus",40],["leviticul","Leviticul","Leviticus",27],
 ["numerii","Numerii","Numbers",36],["deuteronomul","Deuteronomul","Deuteronomy",34],["iosua","Iosua Navi","Joshua",24],
 ["judecatori","Judecătorii","Judges",21],["rut","Rut","Ruth",4],["1regi","1 Regi (1 Samuel)","1 Kingdoms (1 Samuel)",31],
 ["2regi","2 Regi (2 Samuel)","2 Kingdoms (2 Samuel)",24],["3regi","3 Regi","3 Kingdoms (1 Kings)",22],["4regi","4 Regi","4 Kingdoms (2 Kings)",25],
 ["1par","1 Paralipomena","1 Chronicles",29],["2par","2 Paralipomena","2 Chronicles",36],["ezdra","Ezdra","Ezra",10],
 ["neemia","Neemia","Nehemiah",13],["estera","Estera","Esther",10],["iov","Iov","Job",42],["psalmii","Psalmii","Psalms",151],
 ["pildele","Pildele lui Solomon","Proverbs",31],["ecclesiastul","Ecclesiastul","Ecclesiastes",12],["cantarea","Cântarea Cântărilor","Song of Songs",8],
 ["isaia","Isaia","Isaiah",66],["ieremia","Ieremia","Jeremiah",52],["plangeri","Plângerile lui Ieremia","Lamentations",5],
 ["iezechiel","Iezechiel","Ezekiel",48],["daniel","Daniel","Daniel",12],["osea","Osea","Hosea",14],["amos","Amos","Amos",9],
 ["miheia","Miheia","Micah",7],["ioil","Ioil","Joel",4],["avdie","Avdie","Obadiah",1],["iona","Iona","Jonah",4],["naum","Naum","Nahum",3],
 ["avacum","Avacum","Habakkuk",3],["sofonie","Sofonie","Zephaniah",3],["agheu","Agheu","Haggai",2],["zaharia","Zaharia","Zechariah",14],["maleahi","Maleahi","Malachi",3]];
const BUNE = [
 ["tobit","Tobit","Tobit",14],["iudita","Iudita","Judith",16],["baruh","Baruh","Baruch",5],["epistola","Epistola lui Ieremia","Letter of Jeremiah",1],
 ["tineri","Cântarea celor trei tineri","Song of the Three Youths",1],["3ezdra","3 Ezdra","1 Esdras",9],["intelepciunea","Înțelepciunea lui Solomon","Wisdom of Solomon",19],
 ["sirah","Înțelepciunea lui Isus Sirah","Sirach",51],["susana","Istoria Susanei","Susanna",1],["bel","Bel și balaurul","Bel and the Dragon",1],
 ["1mac","1 Macabei","1 Maccabees",16],["2mac","2 Macabei","2 Maccabees",15],["3mac","3 Macabei","3 Maccabees",7],["manase","Rugăciunea regelui Manase","Prayer of Manasseh",1]];
const NT = [
 ["matei","Evanghelia după Matei","Gospel of Matthew",28],["marcu","Evanghelia după Marcu","Gospel of Mark",16],["luca","Evanghelia după Luca","Gospel of Luke",24],
 ["ioan","Evanghelia după Ioan","Gospel of John",21],["faptele","Faptele Apostolilor","Acts",28],["romani","Romani","Romans",16],["1cor","1 Corinteni","1 Corinthians",16],
 ["2cor","2 Corinteni","2 Corinthians",13],["galateni","Galateni","Galatians",6],["efeseni","Efeseni","Ephesians",6],["filipeni","Filipeni","Philippians",4],
 ["coloseni","Coloseni","Colossians",4],["1tes","1 Tesaloniceni","1 Thessalonians",5],["2tes","2 Tesaloniceni","2 Thessalonians",3],["1tim","1 Timotei","1 Timothy",6],
 ["2tim","2 Timotei","2 Timothy",4],["tit","Tit","Titus",3],["filimon","Filimon","Philemon",1],["evrei","Evrei","Hebrews",13],["iacov","Iacov","James",5],
 ["1petru","1 Petru","1 Peter",5],["2petru","2 Petru","2 Peter",3],["1ioan","1 Ioan","1 John",5],["2ioan","2 Ioan","2 John",1],["3ioan","3 Ioan","3 John",1],
 ["iuda","Iuda","Jude",1],["apocalipsa","Apocalipsa","Revelation",22]];
const LUCRU = {iesirea:"t40", leviticul:"p", numerii:"p", deuteronomul:"p", iosua:"p", judecatori:"p"};
const DESCRIERI = {
 facerea:["Facerea lumii, Adam și Eva, potopul, apoi Avraam, Isaac, Iacov și Iosif.","Creation, Adam and Eve, the Flood, then Abraham, Isaac, Jacob and Joseph."],
 iesirea:["Moise, robia din Egipt, cele zece plăgi, trecerea Mării Roșii și Legea de pe Sinai.","Moses, the bondage in Egypt, the ten plagues, the Red Sea and the Law on Sinai."],
 psalmii:["Cântările lui David și ale Bisericii, citite psalm cu psalm.","The songs of David and of the Church, psalm by psalm."],
 matei:["Viața, învățătura, moartea și Învierea Domnului, după Sfântul Matei.","The life, teaching, death and Resurrection of the Lord, according to St Matthew."],
 marcu:["Cea mai scurtă Evanghelie: faptele Domnului, una după alta.","The shortest Gospel: the deeds of the Lord, one after another."],
 luca:["De la Buna Vestire până la drumul spre Emaus și Înălțare.","From the Annunciation to the road to Emmaus and the Ascension."],
 ioan:["„La început era Cuvântul” – Evanghelia ucenicului iubit.","“In the beginning was the Word” – the Gospel of the beloved disciple."]};

const T = {
 ro:{acasa:"Acasă",biblia:"Biblia",despre:"Despre",motto:"Biblia, capitol cu capitol, în picturi și citire",
   sub:"Toată Scriptura, cuvânt cu cuvânt, citită peste picturi în ulei. În fiecare zi, încă puțin.",
   incepe:"Începe de la Facere",ultim:"Cel mai nou film",noi:"Cele mai noi",noiSub:"Ultimele capitole apărute pe canal.",
   intregi:"Filmele întregi",intregiSub:"O carte întreagă, dintr-o bucată.",harta:"Harta Bibliei",hartaSub:"Fiecare carte, în ordinea Bibliei. Apasă pe o carte.",
   facute:"capitole publicate din",tot:"Din toată Biblia",
   gata:"Gata",sepub:"Se publică",lucru:"În lucru",urm:"Urmează",
   vt:"Vechiul Testament",bune:"Cărțile bune de citit",nt:"Noul Testament",cap:"cap.",capitolul:"Capitolul",psalmul:"Psalmul",
   capitolele:"Capitolele",psalmii:"Psalmii",cuprins:"Cuprins",drum:"Drumul prin Biblie",
   inCurand:"în curând",t40:"Toate capitolele sunt făcute; apar pe canal pe rând.",p:"Pregătită: scenariul e gata, urmează picturile.",
   urmText:"Cartea aceasta urmează. Filmele apar aici pe măsură ce sunt gata.",
   filmIntreg:"Filmul întreg",toata:"Toată cartea, dintr-o bucată",priveste:"Privește",
   citeste:"Citește textul capitolului",textSursa:"bibliaortodoxa.ro",alt:"English version",
   ant:"Capitolul anterior",urmat:"Capitolul următor",inapoi:"Toate capitolele",
   numeSite:"Lumina Scripturii",
   subsol:"Lumina Scripturii · textul: Biblia Sinodală · picturile sunt făcute cu ajutorul inteligenței artificiale"},
 en:{acasa:"Home",biblia:"The Bible",despre:"About",motto:"The Bible, chapter by chapter, in paintings and reading",
   sub:"All of Scripture, word for word, read over oil paintings. A little more every day.",
   incepe:"Start with Genesis",ultim:"Newest film",noi:"Newest",noiSub:"The latest chapters on the channel.",
   intregi:"Complete films",intregiSub:"A whole book, in one film.",harta:"Map of the Bible",hartaSub:"Every book, in biblical order. Click a book.",
   facute:"chapters published, out of",tot:"Of the whole Bible",
   gata:"Complete",sepub:"Being published",lucru:"In progress",urm:"Coming",
   vt:"Old Testament",bune:"Deuterocanonical books",nt:"New Testament",cap:"ch.",capitolul:"Chapter",psalmul:"Psalm",
   capitolele:"Chapters",psalmii:"Psalms",cuprins:"Contents",drum:"The journey through the Bible",
   inCurand:"coming soon",t40:"All chapters are made; they appear on the channel one by one.",p:"Prepared: the script is ready, the paintings come next.",
   urmText:"This book is coming. The films will appear here as they are finished.",
   filmIntreg:"Complete film",toata:"The whole book, in one film",priveste:"Watch",
   citeste:"Read the chapter",textSursa:"KJV",alt:"Versiunea în română",
   ant:"Previous chapter",urmat:"Next chapter",inapoi:"All chapters",
   numeSite:"The Light of Scripture",
   subsol:"The Light of Scripture · text: King James Version (Psalms: Brenton) · the paintings are made with the help of artificial intelligence"}};

// luminascripturii.ro/?en deschide site-ul direct în engleză (legătura de pe canalul The Light of Scripture)
let L = /^\?en\b/i.test(location.search) ? "en" : "ro";
const K = () => T[L];
const li = () => L==="ro"?0:1;
const TOATE = [...VT.map(b=>[...b,"vt"]),...BUNE.map(b=>[...b,"bune"]),...NT.map(b=>[...b,"nt"])];
const GRUPE = () => [[K().vt,VT],[K().bune,BUNE],[K().nt,NT]];
const carte = k => TOATE.find(b=>b[0]===k);
const nume = b => L==="ro"?b[1]:b[2];
const pub = k => (DATE.carti[k]||{});
const nPub = k => Object.keys(pub(k)).length;
const TOTAL = TOATE.reduce((s,b)=>s+b[3],0);
const PUBLICATE = TOATE.reduce((s,b)=>s+nPub(b[0]),0);
const CULORI = {gata:"#7fae6e", sepub:"#d4af6a", lucru:"#9c7a52", urm:"#5b5247"};
function stare(b){ const n=nPub(b[0]); if(n && n>=b[3]) return "gata"; if(n) return "sepub"; if(LUCRU[b[0]]) return "lucru"; return "urm"; }
const mini = (id,mare) => `https://i.ytimg.com/vi/${id}/${mare?"hqdefault":"mqdefault"}.jpg`;
const scurt = t => { if(!t) return ""; let s=t.replace(/\s*\|.*$/,""); const i=s.indexOf(": "); return i>-1?s.slice(i+2):s; };
const vid = (k,n) => { const p=pub(k)[n]; return p?p[li()]:null; };
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
const etCap = (k,n) => k==="psalmii"?`${K().psalmul} ${n}`:`${K().capitolul} ${n}`;
const stareText = b => { const s=stare(b), n=nPub(b[0]);
  return s==="gata"?`${K().gata} · ${b[3]} ${K().cap}`: s==="sepub"?`${n} / ${b[3]} ${K().cap}`: s==="lucru"?K().lucru:`${b[3]} ${K().cap}`; };
const NOI = [["facerea",24],["facerea",23],["facerea",22],["psalmii",50]];
const INTREGI = TOATE.filter(b=>DATE.intregi[b[0]]).map(b=>b[0]);
const intreg = k => DATE.intregi[k] ? DATE.intregi[k][li()] : null;
const LEG = {"facerea":[25,"GEN"],"iesirea":[32,"EXO"],"leviticul":[47,"LEV"],"numerii":[59,"NUM"],"deuteronomul":[17,"DEU"],"iosua":[41,"JOS"],"judecatori":[46,"JDG"],"rut":[71,"RUT"],"1regi":[66,"1SA"],"2regi":[67,"2SA"],"3regi":[68,"1KI"],"4regi":[69,"2KI"],"1par":[14,"1CH"],"2par":[15,"2CH"],"ezdra":[23,"EZR"],"neemia":[58,"NEH"],"estera":[21,"EST"],"iov":[42,"JOB"],"psalmii":[65,"PSA"],"pildele":[63,"PRO"],"ecclesiastul":[18,"ECC"],"cantarea":[9,"SNG"],"isaia":[43,"ISA"],"ieremia":[31,"JER"],"plangeri":[64,"LAM"],"iezechiel":[33,"EZK"],"daniel":[16,"DAN"],"osea":[60,"HOS"],"amos":[3,"AMO"],"miheia":[56,"MIC"],"ioil":[39,"JOL"],"avdie":[6,"OBA"],"iona":[40,"JON"],"naum":[57,"NAM"],"avacum":[5,"HAB"],"sofonie":[73,"ZEP"],"agheu":[2,"HAG"],"zaharia":[82,"ZEC"],"maleahi":[52,"MAL"],"tobit":[81,"TOB"],"iudita":[45,"JDT"],"baruh":[8,"BAR"],"epistola":[20,"LJE"],"tineri":[1,"S3Y"],"3ezdra":[24,"1ES"],"intelepciunea":[74,"WIS"],"sirah":[72,"SIR"],"susana":[75,"SUS"],"bel":[7,"BEL"],"1mac":[49,"1MA"],"2mac":[50,"2MA"],"3mac":[51,"3MA"],"manase":[54,"MAN"],"matei":[55,"MAT"],"marcu":[53,"MRK"],"luca":[48,"LUK"],"ioan":[35,"JHN"],"faptele":[26,"ACT"],"romani":[70,"ROM"],"1cor":[12,"1CO"],"2cor":[13,"2CO"],"galateni":[29,"GAL"],"efeseni":[19,"EPH"],"filipeni":[28,"PHP"],"coloseni":[10,"COL"],"1tes":[76,"1TH"],"2tes":[77,"2TH"],"1tim":[78,"1TI"],"2tim":[79,"2TI"],"tit":[80,"TIT"],"filimon":[27,"PHM"],"evrei":[22,"HEB"],"iacov":[30,"JAS"],"1petru":[61,"1PE"],"2petru":[62,"2PE"],"1ioan":[36,"1JN"],"2ioan":[37,"2JN"],"3ioan":[38,"3JN"],"iuda":[44,"JUD"],"apocalipsa":[4,"REV"]};
// textul capitolului: româna pe bibliaortodoxa.ro (Sinodala); engleza pe ebible.org – Brenton (Septuaginta) la Psalmi și la cărțile bune de citit, KJV în rest
function linkText(k,n){ const l=LEG[k]; if(!l) return "https://www.bibliaortodoxa.ro/";
  if(L==="ro") return `https://www.bibliaortodoxa.ro/carte.php?id=${l[0]}&cap=${n}`;
  const bren = k==="psalmii" || carte(k)[4]==="bune";
  return `https://ebible.org/${bren?"eng-Brenton":"eng-kjv2006"}/${l[1]}${String(n).padStart(k==="psalmii"?3:2,"0")}.htm`; }
const ytEmbed = id => `<iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
function vecini(k,n){ const a=Object.keys(pub(k)).map(Number).sort((x,y)=>x-y), i=a.indexOf(+n); return [a[i-1],a[i+1]]; }
const grupePs = () => { const g=[]; for(let i=1;i<=151;i+=10) g.push([i,Math.min(i+9,151)]); return g; };
let grupaPs = 0;

// ---------- drumul între pagini ----------
let R = null, ultimaCarte = "";
function arata(){
  const p=(location.hash.replace(/^#\/?/,"")||"").split("/");
  let h, sec="acasa";
  if(p[0]==="carte" && p[2] && carte(p[1])) { h=R.capitol(p[1],p[2]); sec="biblia"; }
  else if(p[0]==="carte" && carte(p[1])) { h=R.carte(p[1]); sec="biblia"; }
  else if(p[0]==="biblia") { h=R.biblia(); sec="biblia"; }
  else if(p[0]==="despre") { h=R.despre(); sec="despre"; }
  else h=R.acasa();
  document.getElementById("app").innerHTML=h;
  document.documentElement.lang=L;
  document.querySelectorAll("[data-t]").forEach(e=>e.textContent=K()[e.dataset.t]);
  document.querySelectorAll("[data-n]").forEach(a=>a.classList.toggle("activ",a.dataset.n===sec));
  document.querySelectorAll("[data-l]").forEach(x=>x.classList.toggle("activ",x.dataset.l===L));
  if(R.dupa) R.dupa(sec,p);
}
function schimba(l){ L=l; arata(); }
function porneste(randare){
  R=randare;
  window.addEventListener("hashchange",()=>{ const k=(location.hash.split("/")[2]||""); if(k!==ultimaCarte){grupaPs=0; ultimaCarte=k;} arata(); if(!R.faraSus) window.scrollTo(0,0); });
  document.addEventListener("click",e=>{ const b=e.target.closest("[data-l]"); if(b){ e.preventDefault(); schimba(b.dataset.l); } });
  arata();
}

const DESPRE = {
 ro:`<p><b>Lumina Scripturii</b> pune toată Biblia, carte cu carte și capitol cu capitol, în filme: textul e citit cuvânt cu cuvânt, peste picturi în ulei care arată ce se întâmplă în capitol.</p>
   <p>Ținta nu sunt vizualizările, ci toată Scriptura, puțin câte puțin, în fiecare zi. Pe prima pagină, la „Toată Biblia”, se vede ce e gata și ce urmează.</p>
   <p>Textul e citit în întregime, fără nimic scos sau adăugat. La fiecare capitol, butonul „Citiți textul capitolului” vă duce la textul lui scris.</p>
   <p><b>Textul:</b> Biblia Sinodală. Picturile sunt făcute cu ajutorul inteligenței artificiale, după textul Scripturii și după tradiția picturii ortodoxe.</p>
   <p>Filmele sunt și pe canalul YouTube <a href="https://www.youtube.com/@Lumina.Scripturii" target="_blank">Lumina Scripturii</a>, iar în engleză pe <a href="https://www.youtube.com/@The.Light.of.Scripture" target="_blank">The Light of Scripture</a>.</p>`,
 en:`<p><b>The Light of Scripture</b> brings the whole Bible, book by book and chapter by chapter, into film: the text is read word for word over oil paintings showing what happens in the chapter.</p>
   <p>The aim is not views, but the whole of Scripture, a little every day. On the home page, under “The whole Bible”, you can see what is finished and what is coming.</p>
   <p>The text is read in full, with nothing added or left out. On every chapter, the “Read the chapter text” button takes you to the written text.</p>
   <p><b>Text:</b> the King James Version, and Brenton's translation of the Septuagint for the Psalms. The paintings are made with the help of artificial intelligence, following the text of Scripture and the tradition of Orthodox iconography.</p>
   <p>The films are also on YouTube: <a href="https://www.youtube.com/@The.Light.of.Scripture" target="_blank">The Light of Scripture</a>, and in Romanian on <a href="https://www.youtube.com/@Lumina.Scripturii" target="_blank">Lumina Scripturii</a>.</p>`};


// Ce a văzut omul (ține minte doar în browserul lui) și listele de cărți.
const MEM = {
  vazute(){ try{ return JSON.parse(localStorage.getItem("ls_vazute")||"{}"); }catch(e){ return {}; } },
  eVazut(k,n){ return !!this.vazute()[k+"/"+n]; },
  marcheaza(k,n,da){ const o=this.vazute(); if(da) o[k+"/"+n]=1; else delete o[k+"/"+n]; localStorage.setItem("ls_vazute",JSON.stringify(o)); },
  cateVazute(k){ const o=this.vazute(); return Object.keys(o).filter(x=>x.startsWith(k+"/")&&!x.endsWith("/intreg")).length; },
  ultim(){ const u=localStorage.getItem("ls_ultim")||""; const [k,n]=u.split("/"); return (k&&n&&(n==="intreg"?intreg(k):vid(k,+n)))?[k,n]:null; },
  punUltim(k,n){ localStorage.setItem("ls_ultim",k+"/"+n); }
};
const CU_FILME = () => TOATE.filter(b=>nPub(b[0]));
const capList = k => Object.keys(pub(k)).map(Number).sort((a,b)=>a-b);
const primul = k => capList(k)[0];


// Paginile: căutarea, pagina cărții, pagina capitolului (cu trecerea singură la capitolul următor).
const ro = () => L==="ro";
const tr = (a,b) => ro()?a:b;
// „16 capitole”, „28 de capitole”, „50 de psalmi” (în română, „de” se pune de la 20 în sus)
const nrCap = (k,n) => { const ps=k==="psalmii", de=n%100>=20||(n>0&&n%100===0)?"de ":""; return tr(`${n} ${de}${ps?(n===1?"psalm":"psalmi"):(n===1?"capitol":"capitole")}`,`${n} ${ps?"psalm":"chapter"}${n===1?"":"s"}`); };
const cateCap = b => { const n=nPub(b[0]); return stare(b)==="gata" ? (n===1?nrCap(b[0],1):tr(`toate cele ${nrCap(b[0],n)}`,`all ${nrCap(b[0],n)}`)) : tr(`${nrCap(b[0],n)} din ${b[3]}`,`${nrCap(b[0],n)} of ${b[3]}`); };
const imgMare = id => `<img src="https://i.ytimg.com/vi/${id}/maxresdefault.jpg" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${id}/hqdefault.jpg'" alt="">`;
const pozaCarte = k => { const a=capList(k); return a.length? vid(k,a[Math.min(a.length-1, Math.floor(a.length/3))])[0] : null; };
const titluCap = (k,n) => n==="intreg" ? K().toata : scurt((vid(k,+n)||[])[1]||"");
const idCap = (k,n) => (n==="intreg"?intreg(k):vid(k,+n)||[])[0];
const numeScurt = b => ro()? b[1].replace(/^Evanghelia după /,"Evanghelia după ") : b[2];

/* ce a văzut omul (ține minte doar în calculatorul lui) */
const IST = {
  lista(){ try{ return JSON.parse(localStorage.getItem("ls_istoric")||"[]"); }catch(e){ return []; } },
  pune(k,n){ const a=this.lista().filter(x=>x!==k+"/"+n); a.unshift(k+"/"+n); localStorage.setItem("ls_istoric",JSON.stringify(a.slice(0,15))); MEM.punUltim(k,n); if(n!=="intreg") MEM.marcheaza(k,n,true); },
  ultim(){ const x=this.lista().map(s=>s.split("/")).find(([k,n])=>n!=="intreg"&&vid(k,+n)); return x?[x[0],+x[1]]:null; },
  dinCarte(k){ const x=this.lista().find(s=>s.startsWith(k+"/")&&!s.endsWith("/intreg")); return x?+x.split("/")[1]:null; }
};
// capitolul pe care l-ar vedea acum: următorul după ultimul văzut, altfel Facerea 1
function urmatorul(){
  const u=IST.ultim(); if(!u) return ["facerea",1,false];
  const [k,n]=u, nx=vecini(k,n)[1];
  return nx ? [k,nx,true] : [k,n,true];
}
const NOI_TOATE = () => { if(DATE.noi&&DATE.noi.length) return DATE.noi.filter(([k,n])=>vid(k,+n)).map(([k,n])=>[k,+n]); const a=[]; for(let n=nPub("facerea");n>=1&&a.length<8;n--) if(vid("facerea",n)) a.push(["facerea",n]); a.splice(1,0,["psalmii",50]); return a; };

/* firul („Sunteți aici”) */
function fir(...bucati){
  return `<nav class="fir" aria-label="Unde sunteți">${tr("Sunteți aici:","You are here:")} ${[[`#/`,tr("Prima pagină","Home")],...bucati].map(([h,t],i,a)=> i<a.length-1?`<a href="${h}">${esc(t)}</a> ›`:`<b>${esc(t)}</b>`).join(" ")}</nav>`;
}

/* căutarea */
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[„”“"()]/g," ").replace(/\s+/g," ").trim();
const numeCarte = b => [b[1],b[2],b[1].replace(/^Evanghelia după /,""),b[2].replace(/^Gospel of /,""),...(b[1].match(/\(([^)]+)\)/)||[]).slice(1)].map(norm);
function cautaRez(q){
  const Q=norm(q); if(!Q) return [];
  const rez=[], m=Q.match(/^(.*?)\s*(\d+)$/);
  if(m && m[1]) TOATE.forEach(b=>{ const nn=numeCarte(b); if(nn.some(x=>x===m[1]||x.startsWith(m[1]+" ")||(m[1].length>=3&&x.startsWith(m[1])))){ const v=vid(b[0],+m[2]);
     rez.push(v?{h:`#/carte/${b[0]}/${m[2]}`,img:v[0],t:scurt(v[1]),s:`${nume(b)} · ${etCap(b[0],m[2])}`,w:nn.includes(m[1])?0:1}
              :{h:`#/carte/${b[0]}`,t:`${nume(b)} ${m[2]}`,s:(+m[2]<=b[3]?tr("Filmul acestui capitol nu e gata încă.","This chapter's film is not ready yet."):tr(`Cartea are ${nrCap(b[0],b[3])}.`,`The book has ${nrCap(b[0],b[3])}.`)),w:2}); } });
  TOATE.forEach(b=>{ const nn=numeCarte(b); if(nn.some(x=>x.startsWith(Q)||(Q.length>=3&&x.includes(Q)))) rez.push({h:`#/carte/${b[0]}`,img:nPub(b[0])?pozaCarte(b[0]):null,t:nume(b),s:nPub(b[0])?nrCap(b[0],nPub(b[0])):tr("Filmele vor veni.","Films coming."),w:nn.includes(Q)?1:3}); });
  if(Q.length>=3) CU_FILME().forEach(b=>capList(b[0]).forEach(n=>{ const v=vid(b[0],n); if(norm(v[1]).includes(Q)) rez.push({h:`#/carte/${b[0]}/${n}`,img:v[0],t:scurt(v[1]),s:`${nume(b)} · ${etCap(b[0],n)}`,w:4}); }));
  rez.sort((a,b)=>a.w-b.w);
  const vazut=new Set(); return rez.filter(r=>!vazut.has(r.h)&&vazut.add(r.h)).slice(0,30);
}
function cutieCautare(id){
  return `<form class="cauta-box" onsubmit="event.preventDefault();cautaArata('${id}')"><label for="${id}">${tr("Căutați o carte sau un capitol","Search for a book or chapter")}</label>
    <div class="cauta-rand"><input id="${id}" autocomplete="off" placeholder="${tr("de exemplu: Ioan 3, Psalmii, Avraam","e.g. John 3, Psalms, Abraham")}" oninput="cautaArata('${id}')"><button class="buton aur" type="submit">🔍 ${tr("Caută","Search")}</button></div>
    <div class="cauta-rez" id="${id}-rez"></div></form>`;
}
function cautaArata(id){
  const q=document.getElementById(id).value, el=document.getElementById(id+"-rez"), r=cautaRez(q);
  if(!q.trim()){ el.innerHTML=""; return; }
  el.innerHTML = r.length? r.slice(0,8).map(x=>`<a class="r" href="${x.h}">${x.img?`<img src="${mini(x.img)}" alt="">`:`<span class="ic">✝</span>`}<span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span></a>`).join("")
     : `<div class="gol">${tr("Nu am găsit nimic. Încercați numele unei cărți, de exemplu „Matei”.","Nothing found. Try a book name, e.g. “Matthew”.")}</div>`;
}

/* bucăți folosite de mai multe variante */
function cardCap(k,n,o={}){
  const id=idCap(k,n); if(!id) return "";
  const vz = n!=="intreg" && MEM.eVazut(k,n);
  return `<a class="card" href="#/carte/${k}/${n}"><span class="poza"><img loading="lazy" src="${mini(id)}" alt="">${o.nou?`<span class="eti nou">${tr("Nou","New")}</span>`:""}${vz?`<span class="eti vz">✓ ${tr("Văzut","Watched")}</span>`:""}</span>
    <span class="txt"><b>${esc(titluCap(k,n))}</b><small>${esc(nume(carte(k)))} · ${n==="intreg"?K().filmIntreg:etCap(k,n)}</small></span></a>`;
}
function cardCarte(b){
  const n=nPub(b[0]);
  return `<a class="card" href="#/carte/${b[0]}"><span class="poza"><img loading="lazy" src="${mini(pozaCarte(b[0]))}" alt=""></span>
    <span class="txt"><b>${esc(nume(b))}</b><small>${cateCap(b).replace(/^[a-z]/,c=>c.toUpperCase())}</small></span></a>`;
}
// pagina unei cărți; stil: "carduri" | "randuri" | "numere"
function paginaCarte(k, stil, inainte){
  const b=carte(k), n=nPub(k), d=DESCRIERI[k], u=IST.dinCarte(k), p=primul(k);
  const urm = u ? (vecini(k,u)[1]||u) : p;
  let h = (inainte||"") + fir([`#/carte/${k}`,nume(b)]) + `<h1>${esc(nume(b))}</h1>${d?`<p class="intro">${d[li()]}</p>`:""}`;
  if(!n) return h+`<div class="anunt">${LUCRU[k]?tr("Se lucrează acum la filmele acestei cărți. Vor apărea aici, unul câte unul.","The films of this book are being made. They will appear here, one by one."):tr("Filmele acestei cărți vor veni mai târziu. Până atunci, puteți privi cărțile care au deja filme.","The films of this book will come later.")}</div><a class="buton" href="#/">← ${tr("Înapoi la prima pagină","Back to home")}</a>`;
  h += `<div class="actiuni"><a class="buton aur mare" href="#/carte/${k}/${urm}">▶ ${u?tr(`Continuați cu ${etCap(k,urm).toLowerCase()}`,`Continue with ${etCap(k,urm).toLowerCase()}`):tr(`Începeți cu ${etCap(k,p).toLowerCase()}`,`Start with ${etCap(k,p).toLowerCase()}`)}</a>${intreg(k)?`<a class="buton mare" href="#/carte/${k}/intreg">🎬 ${tr("Toată cartea într-un singur film","The whole book in one film")}</a>`:""}</div>`;
  h += `<p class="ajutor">${tr(`Această carte are ${nrCap(k,b[3])}. ${n===b[3]?"Toate au film.":k==="psalmii"?`Până acum, ${n} dintre ei au film; ceilalți vin mai târziu.`:`Până acum, ${n} dintre ele au film; celelalte vin în curând.`} Mai jos, apăsați pe un ${k==="psalmii"?"psalm":"capitol"} ca să-l priviți.${intreg(k)?" <br>🎬 Filmul întreg = toate capitolele cărții, unul după altul.":""}`,`This book has ${nrCap(k,b[3])}; ${n} have films. Tap a ${k==="psalmii"?"psalm":"chapter"} to watch it.${intreg(k)?" The complete film has all the chapters, one after another.":""}`)}</p>`;
  let de=1, pana=b[3];
  if(k==="psalmii"){ const g=grupePs(); [de,pana]=g[grupaPs]; h+=`<div class="grupe">${g.map((x,i)=>`<button class="${i===grupaPs?"activ":""}" onclick="grupaPs=${i};arata()">${x[0]===x[1]?x[0]:x[0]+"–"+x[1]}</button>`).join("")}</div>`; }
  const lista=[]; for(let i=de;i<=pana;i++){ if(vid(k,i)) lista.push(i); else { let j=i; while(j<pana&&!vid(k,j+1)) j++; lista.push([i,j]); i=j; } }
  const curand = ([a,z]) => k==="psalmii" ? tr(a===z?`${etCap(k,a)} – filmul vine mai târziu`:`Psalmii ${a}–${z} – filmele vin mai târziu`, a===z?`${etCap(k,a)} – coming later`:`Psalms ${a}–${z} – coming later`) : tr(a===z?`${etCap(k,a)} – filmul vine în curând`:`${k==="psalmii"?"Psalmii":"Capitolele"} ${a}–${z} – filmele vin în curând`, a===z?`${etCap(k,a)} – coming soon`:`${k==="psalmii"?"Psalms":"Chapters"} ${a}–${z} – coming soon`);
  if(stil==="numere"){
    h += `<div class="numere">${lista.map(x=> Array.isArray(x) ? Array.from({length:x[1]-x[0]+1},(_,j)=>`<span class="nr gol">${x[0]+j}</span>`).join("") :
      `<a class="nr ${MEM.eVazut(k,x)?"vz":""}" href="#/carte/${k}/${x}"><b>${x}</b><small>${esc(titluCap(k,x))}</small></a>`).join("")}</div><p class="ajutor">${tr("Pătratele șterse sunt capitolele care nu au încă film. Bifa ✓ arată ce ați văzut deja.","Faded squares have no film yet. ✓ marks what you have watched.")}</p>`;
  } else if(stil==="randuri"){
    h += `<div class="randuri-lista">${lista.map(x=> Array.isArray(x) ? `<div class="rl gol">${curand(x)}</div>` :
      `<a class="rl" href="#/carte/${k}/${x}"><span class="nr">${x}</span><img loading="lazy" src="${mini(vid(k,x)[0])}" alt=""><span><b>${esc(titluCap(k,x))}</b><small>${etCap(k,x)}${MEM.eVazut(k,x)?` · ✓ ${tr("văzut","watched")}`:""}</small></span><span class="sag">›</span></a>`).join("")}</div>`;
  } else {
    h += `<div class="grila">${lista.map(x=> Array.isArray(x) ? `<div class="card gol"><span class="txt"><b>${curand(x)}</b></span></div>` : cardCap(k,x)).join("")}</div>`;
  }
  return h + `<p><a class="buton" href="#/">← ${tr("Înapoi la prima pagină","Back to home")}</a></p>`;
}
// pagina capitolului (la fel peste tot)
function paginaCapitol(k,n,inainte){
  const b=carte(k), id=idCap(k,n);
  if(!id) return paginaCarte(k,"carduri",inainte);
  IST.pune(k,n);
  const [ant,urm]=vecini(k,n);
  if(n!=="intreg") setTimeout(()=>legaCapitol(k,n,urm),0);
  return (inainte||"") + fir([`#/carte/${k}`,nume(b)],["",n==="intreg"?K().filmIntreg:etCap(k,n)]) +
   `<div class="ecran-mare"><div class="ecran" id="ecran">${ytJs(id)}</div></div>
    <p class="ajutor">${tr("Apăsați pe butonul roșu ▶ din mijlocul imaginii ca să porniți filmul. La sfârșit, pornește singur capitolul următor.","Press the red ▶ button in the middle of the picture to start the film. At the end, the next chapter starts by itself.")}</p>
    <div class="eticheta">${esc(nume(b))} · ${n==="intreg"?K().filmIntreg:etCap(k,n)}</div><h1>${esc(titluCap(k,n))}</h1>
    <div class="actiuni">${ant?`<a class="buton mare" href="#/carte/${k}/${ant}">◀ ${tr("Capitolul dinainte","Previous chapter")} (${ant})</a>`:""}${urm?`<a class="buton aur mare" href="#/carte/${k}/${urm}">${tr("Capitolul următor","Next chapter")} (${urm}) ▶</a>`:""}</div>
    <div class="actiuni">${n!=="intreg"?`<a class="buton" href="${linkText(k,n)}" target="_blank">📖 ${tr("Citiți textul capitolului","Read the chapter text")}</a>`:""}<a class="buton" href="#/carte/${k}">☰ ${tr(`Toate capitolele din ${nume(b)}`,`All chapters of ${nume(b)}`)}</a></div>`;
}
function paginaDespre(inainte){ return (inainte||"") + fir(["",K().despre]) + `<div class="despre"><h1>${K().despre}</h1>${DESPRE[L]}</div>`; }
const listaCarti = l => `<div class="carti-lista">${l.map(b=>{ const n=nPub(b[0]); return `<a class="cl ${n?"":"fara"}" href="#/carte/${b[0]}"><b>${esc(nume(b))}</b><span>${n? (stare(b)==="gata"?"✓ ":"")+cateCap(b) : LUCRU[b[0]]?tr("în curând","soon"):tr("mai târziu","later")}</span></a>`; }).join("")}</div>`;


/* ---- Capitolul următor pornește singur (19.12) ---- */
let AUTO_PORNESTE=false, numTimer=null, ytGata=null;
const ytJs = id => { const a=AUTO_PORNESTE?1:0; AUTO_PORNESTE=false;
  return `<iframe id="yt" src="https://www.youtube-nocookie.com/embed/${id}?rel=0&enablejsapi=1&autoplay=${a}&origin=${encodeURIComponent(location.origin)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="film"></iframe>`; };
function ytApi(){ if(ytGata) return ytGata;
  ytGata=new Promise(res=>{ if(window.YT&&YT.Player) return res(); const v=window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady=()=>{ v&&v(); res(); };
    const sc=document.createElement("script"); sc.src="https://www.youtube.com/iframe_api"; document.head.appendChild(sc); });
  return ytGata; }
function opresteNum(){ if(numTimer){ clearInterval(numTimer); numTimer=null; } const o=document.getElementById("urmeaza"); if(o) o.remove(); }
window.addEventListener("hashchange", opresteNum);
function legaCapitol(k,n,urm){
  opresteNum();
  const fr=document.getElementById("yt"); if(!fr) return;
  ytApi().then(()=>{ if(!document.body.contains(fr)) return;
    new YT.Player(fr,{events:{onStateChange:e=>{ if(e.data===YT.PlayerState.ENDED) laSfarsit(k,n,urm); if(e.data===YT.PlayerState.PLAYING) opresteNum(); }}}); });
}
function laSfarsit(k,n,urm){
  opresteNum(); const ec=document.getElementById("ecran"); if(!ec) return;
  const b=carte(k), o=document.createElement("div"); o.id="urmeaza"; o.className="urmeaza";
  if(!urm){
    const total=b[3], urmNr=+n+1;
    o.innerHTML=`<div class="u-cutie"><p class="u-mic">${tr("S-a terminat","Finished")}: ${esc(nume(b))}, ${etCap(k,n).toLowerCase()}</p>
      <p class="u-mare">${urmNr<=total?tr(`${etCap(k,urmNr)} nu are încă film. Vine în curând.`,`${etCap(k,urmNr)} has no film yet. Coming soon.`):tr(`Acesta a fost ultimul capitol din ${nume(b)}.`,`This was the last chapter of ${nume(b)}.`)}</p>
      <div class="u-butoane"><a class="buton aur mare" href="#/">${tr("Alegeți altă carte","Choose another book")}</a><button class="buton mare" data-reia>↺ ${tr("Priviți din nou","Watch again")}</button></div></div>`;
  } else {
    let s=10;
    o.innerHTML=`<div class="u-cutie"><p class="u-mic">${tr("Urmează","Up next")}: ${esc(nume(b))}, ${etCap(k,urm).toLowerCase()}</p>
      <p class="u-mare">${esc(titluCap(k,urm))}</p>
      <p class="u-num">${tr("Pornește singur în","Starts by itself in")} <b id="u-sec">${s}</b> ${tr("secunde","seconds")}</p>
      <div class="u-butoane"><a class="buton aur mare" href="#/carte/${k}/${urm}" data-acum>▶ ${tr("Porniți acum","Start now")}</a><button class="buton mare" data-stai>✕ ${tr("Rămân aici","Stay here")}</button></div></div>`;
    numTimer=setInterval(()=>{ s--; const e=document.getElementById("u-sec"); if(e) e.textContent=s;
      if(s<=0){ clearInterval(numTimer); numTimer=null; AUTO_PORNESTE=true; location.hash=`#/carte/${k}/${urm}`; } },1000);
  }
  if(window.matchMedia("(max-width:760px)").matches) ec.parentNode.after(o); else ec.appendChild(o);
  o.addEventListener("click",ev=>{
    if(ev.target.closest("[data-acum]")) { AUTO_PORNESTE=true; }
    if(ev.target.closest("[data-stai]")) { opresteNum(); }
    if(ev.target.closest("[data-reia]")) { opresteNum(); const f=document.getElementById("yt"); if(f) f.contentWindow.postMessage(JSON.stringify({event:"command",func:"seekTo",args:[0,true]}),"*"), f.contentWindow.postMessage(JSON.stringify({event:"command",func:"playVideo",args:[]}),"*"); }
  });
}


// ---------- paginile ----------
function limba(){ const a=document.getElementById("limba"); a.dataset.l=ro()?"en":"ro"; a.textContent=ro()?"🇬🇧 English":"🇷🇴 Română"; a.classList.remove("activ"); }
porneste({
 acasa(){
  const [k,n,cont]=urmatorul(), ist=IST.lista().map(x=>x.split("/")).filter(([a,b])=>idCap(a,b));
  return `<section class="bun-venit"><img src="imagini/golgota.jpg" alt=""><div class="txt"><h1>${tr("Bine ați venit!","Welcome!")}</h1>
     <p>${tr("Aici găsiți Biblia în filme, carte cu carte și capitol cu capitol: textul citit cuvânt cu cuvânt, peste picturi.","The Bible in films, book by book and chapter by chapter: the text read word for word, over paintings.")}</p>
     <a class="buton aur mare" href="#/carte/${k}/${n}">▶ ${cont?tr(`Continuați: ${nume(carte(k))}, ${etCap(k,n).toLowerCase()}`,`Continue: ${nume(carte(k))}, ${etCap(k,n).toLowerCase()}`):tr("Începeți cu Facerea, capitolul 1","Start with Genesis, chapter 1")}</a></div></section>
   ${cutieCautare("c1")}
   ${ist.length?`<h2>${tr("Continuați de unde ați rămas","Continue where you left off")}</h2><p class="sub">${tr("Filmele pe care le-ați văzut ultima dată.","The films you watched last.")}</p><div class="grila">${ist.slice(0,4).map(([a,b])=>cardCap(a,b)).join("")}</div>`:""}
   <h2>${tr("Cele mai noi capitole","Newest chapters")}</h2><p class="sub">${tr("Filmele apărute cel mai recent.","The most recent films.")}</p><div class="grila">${NOI_TOATE().slice(0,4).map(([a,b],i)=>cardCap(a,b,{nou:i<3})).join("")}</div>
   <h2>${tr("Cărțile cu filme","Books with films")}</h2><p class="sub">${tr("Apăsați pe o carte ca să vedeți filmele ei.","Tap a book to see its films.")}</p><div class="grila">${CU_FILME().map(cardCarte).join("")}</div>
   <h2>${K().intregi}</h2><p class="sub">${tr("Toată cartea într-un singur film, de la primul capitol la ultimul.","The whole book in one film, from the first chapter to the last.")}</p><div class="grila">${INTREGI.map(x=>cardCap(x,"intreg")).join("")}</div>
   <h2>${tr("Toată Biblia","The whole Bible")}</h2><p class="sub">${tr("Toate cărțile, în ordine. Lângă fiecare scrie câte capitole puteți vedea acum.","All the books, in order, with how many chapters you can watch now.")}</p>
   ${GRUPE().filter(([t,l])=>l.some(b=>nPub(b[0]))).map(([t,l])=>`<h3>${t}</h3>${listaCarti(l)}`).join("")}
   <h2>${tr("Urmează în curând","Coming soon")}</h2><p class="sub">${tr("La aceste cărți lucrăm acum. Filmele lor vin primele.","We are working on these now. Their films come first.")}</p>${listaCarti(TOATE.filter(b=>LUCRU[b[0]]&&!nPub(b[0])))}`;
 },
 biblia(){ return this.acasa(); },
 carte(k){ return paginaCarte(k,"carduri"); },
 capitol(k,n){ return paginaCapitol(k,n); },
 despre(){ return paginaDespre(); },
 dupa(){ limba(); document.title=K().numeSite; }
});
