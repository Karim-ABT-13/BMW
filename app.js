// Frames extracted from the video: frames/f0001.webp ... f0394.webp
const FRAMES=Array.from({length:394},(_,i)=>"frames/f"+String(i+1).padStart(4,"0")+".webp");
const {useState,useEffect,useRef}=React,h=React.createElement;
gsap.registerPlugin(ScrollTrigger);
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const BN=["BMW","MINI","Rolls-Royce","BMW Motorrad"],YR=["1916","1923","1928","1972","1999","2013"],RN=["i4","iX","i7","Neue Klasse"];
const T={
ar:{dir:"rtl",title:"BMW | متعة القيادة",nav:["القصة","العلامات","التاريخ","BMW M","المستقبل"],
 h1:["متعة القيادة","بحتة."],heroP:"تعرّف على BMW، الشركة البافارية التي بدأت بمحركات الطائرات عام 1916 وأصبحت مرجعًا عالميًا في الأداء والهندسة.",hint:"مرّر للأسفل لتحريك الفيديو",
 storyH:"من مصنع محركات إلى علامة أحلام",story:["تأسست الشركة في ميونخ عام 1916 باسم Bayerische Flugzeug-Werke لتصنيع محركات الطائرات. وبعد الحرب العالمية الأولى انتقلت إلى الدراجات النارية عام 1923، ثم دخلت عالم السيارات عام 1928.","منذ ذلك الوقت تدور فلسفتها حول فكرة واحدة: سيارة تُبنى من أجل السائق. توزيع وزن متوازن، ودفع خلفي في كثير من الطرازات، وهندسة تجعل الطريق أكثر متعة."],
 statsH:"الشركة بالأرقام",sl:["سنة التأسيس في ميونخ، ألمانيا","سيارة سلّمتها المجموعة لعملائها خلال 2024 تقريبًا","موظف يعملون في مواقعها حول العالم","علامات تجارية تحت مظلة مجموعة BMW"],ss:["","مليون+","ألف تقريبًا",""],
 brandsH:"أربع علامات، مجموعة واحدة",brandsP:"تجمع مجموعة BMW علامات تخدم أذواقًا مختلفة. اضغط على أي علامة لتعرف المزيد.",
 BR:[["سيارات الأداء والفخامة الرياضية","العلامة الأم. من سيارات السيدان الشهيرة إلى سيارات الدفع الرباعي وسلسلة i الكهربائية، وكلها مبنية حول قيادة تركّز على السائق."],["مدينية بشخصية مرحة","سيارات صغيرة الحجم كبيرة الشخصية، تجمع رشاقة التعامل في الشوارع الضيقة مع تصميم يُعرف من النظرة الأولى."],["قمة الفخامة المصنوعة يدويًا","تُبنى سيارات رولز رويس في مصنع غودوود في إنجلترا، وتُفصَّل في الغالب وفق رغبات كل عميل على حدة."],["دراجات نارية منذ 1923","بدأت القصة بالدراجة R32 ذات محرك البوكسر، وما زالت الدراجات النارية جزءًا أصيلًا من هوية الشركة."]],
 tlH:"أكثر من مئة عام من الإنجازات",TL:["تأسيس الشركة في ميونخ لصناعة محركات الطائرات.","إطلاق أول دراجة نارية، الطراز R32 بمحرك بوكسر.","دخول عالم السيارات مع أول سيارة تحمل شعار الشركة.","تأسيس BMW Motorsport GmbH، التي أصبحت لاحقًا BMW M.","فوز السيارة BMW V12 LMR بسباق لومان 24 ساعة.","إطلاق i3، أول سيارة BMW كهربائية بالكامل تُنتج بكميات تجارية."],
 mH:"حيث تلتقي السيارة بالمضمار",mP:"منذ عام 1972 تبني BMW M سيارات تأخذ روح السباقات إلى الطريق العادي. الألوان الثلاثة في شعارها ترمز إلى هذا الإرث.",
 M:[["مشتقة من المضمار","تُصمَّم أنظمة التعليق والفرامل والتبريد في سيارات M بخبرة اكتسبتها الشركة من سباقات التحمل."],["ألياف الكربون","تستخدم طرازات M ألياف الكربون في الأسقف وأجزاء الهيكل لتخفيف الوزن وزيادة الصلابة."],["استجابة فورية","يُضبط المحرك وناقل الحركة والتوجيه معًا ليشعر السائق بالسيارة كأنها امتداد ليده."]],
 futH:"المستقبل كهربائي والمتعة باقية",futP:"تتوسع BMW في السيارات الكهربائية، وتبني جيلها القادم على منصة Neue Klasse التي تركّز على الكفاءة والشحن السريع والبرمجيات.",R:["كوبيه كهربائية بأربعة أبواب","SUV كهربائية رائدة في التقنية","سيدان فاخرة بالكامل كهربائيًا","الجيل القادم من منصة السيارات الكهربائية"],
 closeH:"ابدأ رحلتك مع BMW",closeP:"استعرض الطرازات الحالية، أو اعرف المزيد عن الشركة من موقعها الرسمي.",b1:"الموقع الرسمي",b2:"العودة إلى البداية",foot:"موقع تعريفي غير رسمي. BMW وشعارها علامات تجارية مسجلة لشركة BMW AG."},
fr:{dir:"ltr",title:"BMW | Le plaisir de conduire",nav:["Histoire","Marques","Chronologie","BMW M","Avenir"],
 h1:["Le plaisir de","conduire."],heroP:"Découvrez BMW, l’entreprise bavaroise née en 1916 dans les moteurs d’avion et devenue une référence mondiale de la performance et de l’ingénierie.",hint:"Faites défiler pour lancer la vidéo",
 storyH:"D’un fabricant de moteurs à une marque de rêve",story:["L’entreprise est fondée à Munich en 1916 sous le nom de Bayerische Flugzeug-Werke pour fabriquer des moteurs d’avion. Après la Première Guerre mondiale, elle se tourne vers la moto en 1923, puis vers l’automobile en 1928.","Depuis, une idée la guide : une voiture conçue autour du conducteur. Répartition équilibrée des masses, propulsion arrière sur de nombreux modèles et une ingénierie qui rend la route plus agréable."],
 statsH:"L’entreprise en chiffres",sl:["Année de fondation à Munich, en Allemagne","Véhicules livrés aux clients par le groupe en 2024, environ","Employés dans ses sites à travers le monde, environ","Marques réunies au sein du groupe BMW"],ss:["","millions+","000 environ",""],
 brandsH:"Quatre marques, un seul groupe",brandsP:"Le groupe BMW réunit des marques pour des goûts différents. Touchez une marque pour en savoir plus.",
 BR:[["Voitures de performance et de luxe sportif","La marque mère. Des berlines célèbres aux SUV et à la gamme électrique i, tout est pensé autour d’une conduite centrée sur le conducteur."],["Citadines pleines de caractère","De petites voitures à forte personnalité, alliant l’agilité en ville à un design reconnaissable au premier regard."],["Le summum du luxe fait main","Les Rolls-Royce sont construites à l’usine de Goodwood, en Angleterre, et souvent personnalisées selon les souhaits de chaque client."],["Motos depuis 1923","Tout a commencé avec la R32 et son moteur boxer, et la moto reste une part essentielle de l’identité de l’entreprise."]],
 tlH:"Plus d’un siècle de jalons",TL:["Fondation de l’entreprise à Munich pour fabriquer des moteurs d’avion.","Lancement de la première moto, la R32 à moteur boxer.","Entrée dans l’automobile avec la première voiture portant l’emblème de la marque.","Création de BMW Motorsport GmbH, devenue plus tard BMW M.","La BMW V12 LMR remporte les 24 Heures du Mans.","Lancement de la i3, première BMW 100 % électrique produite en série commerciale."],
 mH:"Là où la voiture rencontre la piste",mP:"Depuis 1972, BMW M conçoit des voitures qui apportent l’esprit de la course sur route. Les trois couleurs de son emblème symbolisent cet héritage.",
 M:[["Née sur la piste","Suspension, freins et refroidissement des modèles M s’appuient sur l’expérience acquise en courses d’endurance."],["Fibre de carbone","Les modèles M emploient la fibre de carbone pour les toits et certaines pièces de carrosserie afin d’alléger et de rigidifier."],["Réponse immédiate","Moteur, boîte et direction sont réglés ensemble pour que la voiture soit le prolongement des mains du conducteur."]],
 futH:"L’avenir est électrique, le plaisir reste",futP:"BMW développe son offre électrique et bâtit sa prochaine génération sur la plateforme Neue Klasse, axée sur l’efficacité, la recharge rapide et le logiciel.",R:["Coupé électrique à quatre portes","SUV électrique en pointe de la technologie","Berline de luxe 100 % électrique","Plateforme électrique de nouvelle génération"],
 closeH:"Commencez votre voyage avec BMW",closeP:"Parcourez les modèles actuels, ou découvrez l’entreprise sur son site officiel.",b1:"Site officiel",b2:"Retour en haut",foot:"Site informatif non officiel. BMW et son logo sont des marques déposées de BMW AG."},
en:{dir:"ltr",title:"BMW | Sheer Driving Pleasure",nav:["Story","Brands","History","BMW M","Future"],
 h1:["Sheer driving","pleasure."],heroP:"Meet BMW, the Bavarian company that started with aircraft engines in 1916 and became a global reference in performance and engineering.",hint:"Scroll down to play the video",
 storyH:"From an engine maker to a dream brand",story:["The company was founded in Munich in 1916 as Bayerische Flugzeug-Werke to build aircraft engines. After the First World War it moved into motorcycles in 1923, and entered the car business in 1928.","Ever since, one idea has guided it: a car built around the driver. Balanced weight distribution, rear-wheel drive in many models, and engineering that makes the road more enjoyable."],
 statsH:"The company in numbers",sl:["Year founded in Munich, Germany","Vehicles delivered to customers by the group in 2024, approximately","Employees working at its sites worldwide, approximately","Brands under the BMW Group umbrella"],ss:["","million+","k approx.",""],
 brandsH:"Four brands, one group",brandsP:"BMW Group brings together brands that serve different tastes. Tap a brand to learn more.",
 BR:[["Performance and sporty luxury cars","The parent brand. From the famous sedans to SUVs and the electric i range, all built around a driver-focused experience."],["Playful city cars","Small cars with big personality, combining agility in tight streets with a design recognisable at a glance."],["The peak of handcrafted luxury","Rolls-Royce cars are built at the Goodwood plant in England, and are mostly tailored to each customer’s wishes."],["Motorcycles since 1923","The story began with the R32 and its boxer engine, and motorcycles remain a core part of the company’s identity."]],
 tlH:"More than a century of milestones",TL:["The company is founded in Munich to build aircraft engines.","The first motorcycle launches, the R32 with a boxer engine.","Entry into the car world with the first car to carry the company’s badge.","BMW Motorsport GmbH is founded, later known as BMW M.","The BMW V12 LMR wins the 24 Hours of Le Mans.","The i3 launches, BMW’s first fully electric car built in commercial volumes."],
 mH:"Where the car meets the track",mP:"Since 1972, BMW M has been building cars that bring the spirit of racing to everyday roads. The three colours in its emblem stand for this heritage.",
 M:[["Born on the track","Suspension, brakes and cooling in M cars draw on experience gained in endurance racing."],["Carbon fibre","M models use carbon fibre in roofs and body parts to cut weight and add stiffness."],["Instant response","Engine, gearbox and steering are tuned together so the car feels like an extension of the driver’s hands."]],
 futH:"The future is electric, the joy stays",futP:"BMW is expanding in electric cars and building its next generation on the Neue Klasse platform, focused on efficiency, fast charging and software.",R:["Four-door electric coupé","Technology-leading electric SUV","Fully electric luxury saloon","Next-generation electric platform"],
 closeH:"Start your journey with BMW",closeP:"Browse the current models, or learn more about the company on its official website.",b1:"Official website",b2:"Back to the top",foot:"Unofficial informational site. BMW and its logo are registered trademarks of BMW AG."}
};

function Nav({t,lang,setLang}){
  const ids=["story","brands","history","m","future"];
  return h("nav",null,h("b",null,"BMW"),
    h("ul",null,ids.map((i,k)=>h("li",{key:i},h("a",{href:"#"+i},t.nav[k])))),
    h("div",{className:"lg",role:"group","aria-label":"Language"},["ar","fr","en"].map(l=>h("button",{key:l,className:l===lang?"on":"","aria-pressed":l===lang,onClick:()=>setLang(l)},l.toUpperCase()))));
}

function Hero({t}){
  const root=useRef(),v=useRef(),bar=useRef();
  useEffect(()=>{
    const cv=v.current,q=gsap.utils.selector(root),ctx=cv.getContext("2d"),N=FRAMES.length,imgs=new Array(N),S={f:0};
    const draw=()=>{
      let i=Math.min(N-1,Math.max(0,Math.round(S.f)));while(i>0&&!imgs[i])i--;
      const im=imgs[i];if(!im)return;
      const dpr=Math.min(devicePixelRatio||1,2),W=Math.round(cv.clientWidth*dpr),H=Math.round(cv.clientHeight*dpr);
      if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
      const s=Math.max(W/im.naturalWidth,H/im.naturalHeight),w=im.naturalWidth*s,hh=im.naturalHeight*s;
      ctx.drawImage(im,(W-w)/2,(H-hh)/2,w,hh);
    };
    FRAMES.forEach((u,i)=>{const im=new Image();im.onload=()=>{imgs[i]=im;if(i===0||i===Math.round(S.f))draw()};im.src=u});
    addEventListener("resize",draw);
    if(!RM){
      gsap.from(q(".ln span"),{yPercent:115,duration:1.2,stagger:.14,ease:"power4.out",delay:.15});
      gsap.from(q(".f"),{opacity:0,y:18,duration:1,delay:.8,stagger:.12,ease:"power2.out"});
    }
    const tl=gsap.timeline({defaults:{ease:"none"},scrollTrigger:{trigger:root.current,start:"top top",end:"+=500%",pin:true,scrub:RM?true:.7,anticipatePin:1,
      onUpdate:s=>{bar.current.style.width=s.progress*100+"%"}}});
    tl.to(S,{f:N-1,duration:1,onUpdate:draw},0).to(q(".intro"),{opacity:0,y:-40,duration:.08},.1);
    const rf=()=>ScrollTrigger.refresh();addEventListener("load",rf);
    return()=>{removeEventListener("load",rf);removeEventListener("resize",draw);tl.scrollTrigger&&tl.scrollTrigger.kill();tl.kill()};
  },[]);
  return h("section",{className:"pin",ref:root},
    h("div",{className:"stage","aria-hidden":"true"},h("canvas",{ref:v}),h("div",{className:"bar"},h("i",{ref:bar}))),
    h("div",{className:"hero-txt"},
      h("div",{className:"intro hero"},
        h("div",{className:"stripe f"},h("i"),h("i"),h("i")),
        h("h1",null,h("span",{className:"ln"},h("span",null,t.h1[0])),h("span",{className:"ln"},h("span",null,t.h1[1]))),
        h("p",{className:"f"},t.heroP),
        h("div",{className:"hint f"},t.hint))));
}

function Story({t}){
  return h("section",{className:"sec",id:"story"},h("h2",null,t.storyH),h("p",null,t.story[0]),h("p",null,t.story[1]));
}

function Count({to,from=0,dec=0,suf,label,lang}){
  const r=useRef(),o=useRef({v:from}),lg=useRef(lang);lg.current=lang;
  const show=()=>{let s=o.current.v.toFixed(dec);if(lg.current==="fr")s=s.replace(".",",");r.current.textContent=s};
  useEffect(()=>{
    show();
    const k=gsap.to(o.current,{v:to,duration:RM?.01:1.8,ease:"power2.out",scrollTrigger:{trigger:r.current,start:"top 88%",once:true},onUpdate:show});
    return()=>k.kill();
  },[]);
  useEffect(show,[lang]);
  return h("div",{className:"stat"},h("div",{className:"n"},h("b",{ref:r,style:{font:"inherit"}}),suf&&h("small",null,suf)),h("span",{className:"l"},label));
}
function Stats({t,lang}){
  const C=[{to:1916,from:1880},{to:2.4,dec:1},{to:150},{to:4}];
  return h("section",{className:"sec"},h("h2",null,t.statsH),
    h("div",{className:"full"},C.map((c,i)=>h(Count,{key:i,...c,lang,suf:t.ss[i],label:t.sl[i]}))));
}

function Brands({t}){
  const [o,setO]=useState(0);
  return h("section",{className:"sec",id:"brands"},h("h2",null,t.brandsH),h("p",null,t.brandsP),
    h("div",{className:"acc"},BN.map((n,i)=>h("div",{key:n,className:i===o?"o":""},
      h("button",{"aria-expanded":i===o,onClick:()=>setO(i===o?-1:i)},h("div",null,h("h3",null,n),h("em",null,t.BR[i][0])),h("span",{className:"pm"})),
      h("div",{className:"pn"+(i===o?" o":"")},h("div",null,h("p",null,t.BR[i][1])))))));
}

function History({t}){
  const r=useRef();
  useEffect(()=>{
    const ks=[...r.current.children].map(li=>ScrollTrigger.create({trigger:li,start:"top 68%",end:"bottom 68%",toggleClass:{targets:li,className:"on"}}));
    return()=>ks.forEach(k=>k.kill());
  },[]);
  return h("section",{className:"sec",id:"history"},h("h2",null,t.tlH),
    h("ol",{className:"tl",ref:r},YR.map((y,i)=>h("li",{key:y},h("span",{className:"y"},y),h("p",null,t.TL[i])))));
}

function M({t}){
  return h("section",{className:"sec",id:"m"},
    h("div",{className:"bigm"},"M"),h("div",{className:"stripe"},h("i"),h("i"),h("i")),
    h("h2",null,t.mH),h("p",null,t.mP),
    h("ul",{className:"rows"},t.M.map(([a,b])=>h("li",{key:a},h("b",null,a),h("span",null,b)))));
}

function Future({t}){
  return h("section",{className:"sec",id:"future"},h("h2",null,t.futH),h("p",null,t.futP),
    h("ul",{className:"rows"},RN.map((a,i)=>h("li",{key:a},h("b",{style:{direction:"ltr",textAlign:"start"}},a),h("span",null,t.R[i])))));
}

function Close({t}){
  return h("section",{className:"sec"},h("h2",null,t.closeH),h("p",null,t.closeP),
    h("div",{className:"acts"},h("a",{className:"btn p",href:"https://www.bmw.com",target:"_blank",rel:"noopener"},t.b1),h("a",{className:"btn",href:"#story"},t.b2)),
    h("footer",null,t.foot));
}

function App(){
  const [lang,setLang]=useState(()=>{try{const l=localStorage.getItem("bmw-lang");return T[l]?l:"ar"}catch(e){return"ar"}});
  const t=T[lang];
  useEffect(()=>{
    const d=document.documentElement;d.lang=lang;d.dir=t.dir;document.title=t.title;
    try{localStorage.setItem("bmw-lang",lang)}catch(e){}
    const id=setTimeout(()=>ScrollTrigger.refresh(),80);return()=>clearTimeout(id);
  },[lang]);
  return h(React.Fragment,null,h(Nav,{t,lang,setLang}),h(Hero,{t}),
    h("main",null,h(Story,{t}),h(Stats,{t,lang}),h(Brands,{t}),h(History,{t}),h(M,{t}),h(Future,{t}),h(Close,{t})));
}
ReactDOM.createRoot(document.getElementById("root")).render(h(App));
