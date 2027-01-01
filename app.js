// Draws the pages. build.mjs runs this in Node to write every page as plain HTML, so readers, search
// engines and AI assistants get the full text without running any script. In the browser the same
// functions only serve the filter and view buttons.
function site(WORKS,lang,view='photos',group='All'){
  const FURNITURE=['Chairs','Cabinets & Shelves','Tables'];
  // The menu. A work can stand on more than one page; edit the lists to move it.
  // Text pairs are [繁體中文, English].
  const PAGES={
    shop:{title:['家具','Furniture'],text:['這裡的椅子、櫃子和桌子，每一件都在香港人手製作，有成功過的，也有失敗過的。我希望它們不只屬於某一個人，也屬於同在香港的大家。願它們能夠以自身的形態，訴說這座城市的精神，就像一杯凍檸茶，一喝便知道是香港。','The chairs, cabinets and tables here are all made by hand in Hong Kong. Some succeeded, and some failed. I hope they belong not only to one person, but to all of us who share Hong Kong. May each, in its own form, speak of the spirit of this city, like a glass of iced lemon tea: one sip, and you know it is Hong Kong.'],
      has:w=>FURNITURE.includes(w.category)||['baby-cot','cat-tub'].includes(w.slug)},
    artworks:{title:['作品','Works'],text:['小木雕與花器，可以觀看，也可以握在手裡。','Small carvings and vessels, made for looking at and for holding.'],
      has:w=>['Small Carvings','Sculpture','Digital Art'].includes(w.category)||['hill-vases','demi-contemporary-vase','waiting'].includes(w.slug)},
    exhibitions:{title:['展覽','Exhibitions'],shows:[
        [['2023年','2023'],['同舟共濟','In the Same Boat'],['於金鐘統一中心展出','Shown at United Centre, Admiralty']],
        [['2021年12月','December 2021'],['在廢墟尋找重生','Searching for Rebirth in the Ruins'],['喃 × 好木多磨微展覽，12月18日至26日','Micro-exhibition, Nam Nam × Studio Homotomo, 18 to 26 December']],
        [['2021年','2021'],['「Made in Hong Kong」香港製工藝展','“Made in Hong Kong” Arts & Crafts Exhibition'],['聯展','Co-exhibition']],
        [['2019年2月','February 2019'],['人類紀的序曲','Prelude to the Anthropocene'],['與 Wewah 合作的彩繪鋼琴，於添馬公園展出','Painted piano with Wewah, shown at Tamar Park']]],
      has:w=>['boy-on-mushroom-cloud','in-the-same-boat','anthropocene-prelude'].includes(w.slug)},
    collaborations:{title:['合作','Collaborations'],text:['與書店、品牌、朋友，或把作品帶回家的人一起完成的作品。','Work shaped together with a bookshop, a brand, a friend, or the person who took the piece home.'],
      has:w=>['boy-on-mushroom-cloud','hill-vases','anthropocene-prelude','free-pricing','elephants-on-cloud'].includes(w.slug)||!!w.partner},
  };
  const GROUPS={'All':'全部','Chairs':'椅子','Cabinets & Shelves':'櫃與架','Tables':'桌几'};
  const IG='https://www.instagram.com/';
  const PATH={'':'/',shop:'/furniture',artworks:'/works',exhibitions:'/exhibitions',collaborations:'/collaborations',about:'/about',gifts:'/gifts',studio:'/studio'};
  const t=(zh,en)=>lang==='zh'?zh:en, pick=a=>t(a[0],a[1]);
  const to=p=>lang==='zh'?p:(p==='/'?'/en':'/en'+p), workUrl=w=>to('/works/'+w.slug);
  const of=(w,k)=>lang==='zh'&&w.zh&&w.zh[k]||w[k];
  const get=s=>{const w=WORKS.find(w=>w.slug===s);if(!w)throw new Error('no work '+s);return w;};
  const link=s=>`<a href="${workUrl(get(s))}">${esc(of(get(s),'title'))}</a>`;
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const when=d=>{const [y,m]=d.split('-');if(lang==='zh')return y+'年'+(+m)+'月';return MONTHS[+m-1]+' '+y;};
  // Rows of photos. Every photo in a row has the same height and the row runs from the left edge to the
  // right edge, so nothing floats: a photo's share of the width is its own proportion (class rNNN).
  // "fill" is how much proportion a row should hold: 3 = two wide photos, 4.4 = three.
  const tiny=w=>PAGES.artworks.has(w), ratio=m=>Math.round(m.w/m.h*100)/100;
  function rows(list,of,fill){
    const n=list.length, best=[...Array(n+1)].map(()=>({c:Infinity})); best[0]={c:0};
    for(let i=0;i<n;i++)for(let k=1;k<=3&&i+k<=n;k++){
      const f=fill(i), sum=list.slice(i,i+k).reduce((a,x)=>a+of(x),0), c=best[i].c+Math.log(sum/f)**2;
      if(c<best[i+k].c)best[i+k]={c,from:i};
    }
    const out=[]; for(let j=n;j>0;j=best[j].from)out.unshift(list.slice(best[j].from,j)); return out;
  }
  // A row that is too short to fill the width keeps its height and leaves the rest empty on the right.
  const row=(set,of,draw,least=2.2)=>{const sum=set.reduce((a,x)=>a+of(x),0), rest=Math.round((least-sum)*10);
    return '<div class="row">'+set.map(draw).join('')+(rest>0?`<b class="x${rest}"></b>`:'')+'</div>';};
  // The selected pieces on the home page: furniture in large pairs, small carvings together in one smaller row.
  const SELECTED=[['lion-rock-bench','begonia-walnut-cabinet'],['owls-on-the-moon','miss-mushroom','waiting'],['hill-chair-and-cat','walnut-cabinet'],['hill-chair-mixed-woods','iced-lemon-tea'],['maple-bench-and-stool','skateboard-stool']];
  function photos(list,selected=false,one=false){
    const lead=w=>ratio(w.images[0]), big=selected||list.length<4;
    const chosen=selected?SELECTED.map(r=>r.map(s=>list.find(w=>w.slug===s)).filter(Boolean)).filter(r=>r.length):[];
    const left=list.filter(w=>!chosen.flat().includes(w));
    const sets=one?[list]:[...chosen,...rows(left,lead,i=>big||(i<2&&!selected&&list.length<30)?3:4.4)], last=list[list.length-1];
    return `<div class="grid${big?' big':''}">`+sets.map(set=>row(set,lead,w=>{
      const m=w.images[0];
      return `<a class="piece r${Math.round(lead(w)*100)}${big&&tiny(w)&&set.length===3?' tiny':''}${!big&&w===last&&list.length%2?' odd':''}" href="${workUrl(w)}"><img src="/${m.src}" alt="" width="${m.w}" height="${m.h}" loading="lazy"><i></i><div class="cap"><h2>${esc(of(w,'title'))}</h2><span>${esc(of(w,'materials'))}${t('，',', ')}${esc(w.year)}</span></div></a>`;
    })).join('')+'</div>';
  }
  const table=list=>'<ul class="list">'+list.map(w=>`<li><a href="${workUrl(w)}"><img src="/${w.images[0].src}" alt="" loading="lazy" width="84" height="63"><h2>${esc(of(w,'title'))}</h2><span class="m">${esc(of(w,'materials'))}</span><span class="y">${esc(w.year)}</span></a></li>`).join('')+'</ul>';

  // Upright phones get their own crop of the cover, framed exactly as the wide file would be
  const cover=()=>`<h1 class="vh" tabindex="-1">${t('Studio Homotomo 好木多磨工作室','Studio Homotomo')}</h1><div class="hero"><a class="cover" href="#works" aria-label="${t('看全部作品','See all pieces')}"><picture><source media="(max-width:760px) and (max-aspect-ratio:3/4)" srcset="/img/cover-v2-phone-810.jpg 810w, /img/cover-v2-phone-1148.jpg 1148w" sizes="max(100vw, 75vh)" width="1148" height="1530"><img src="/img/cover-v2-1920.jpg" srcset="/img/cover-v2-1920.jpg 1920w, /img/cover-v2-2720.jpg 2720w" sizes="max(100vw, 178vh)" fetchpriority="high" alt="${t('午後陽光下，一大一小兩隻胡桃木大象站在木雲上，放在小山形的椅子上','A big and a small walnut elephant on a wooden cloud, standing on a hill-shaped stool in afternoon light')}" width="2720" height="1530"></picture></a><p class="say">${t('希望透過創作，<br>為世界帶來一點溫暖。','Through making, I hope to bring<br>a little warmth to the world.')}</p></div>`;
  const section=(key)=>{
    const p=PAGES[key], all=p?WORKS.filter(p.has):WORKS;
    const groups=key==='shop'?['All',...FURNITURE]:['All'], g0=groups.includes(group)?group:'All';
    const list=all.filter(w=>g0==='All'||w.category===g0);
    const feat=list.filter(w=>w.featured), split=!p&&view==='photos'&&feat.length>0;
    const btn=(k,v,label,on)=>`<button type="button" data-${k}="${esc(v)}" aria-pressed="${on}">${esc(label)}</button>`;
    return `${split?`${photos(feat,true)}<h2 class="sec more">${t('更多作品','More works')}</h2>`:''}${all.length>2?`<div class="tools">
      ${groups.length>1?`<div role="group" aria-label="${t('分類','Filter')}">${groups.map(g=>btn('group',g,t(GROUPS[g],g),g===g0)).join('')}</div>`:'<div></div>'}
      <div role="group" aria-label="${t('顯示方式','View')}">${btn('view','photos',t('圖片','Photos'),view==='photos')+btn('view','list',t('列表','List'),view==='list')}</div></div>`:''}
      ${view==='list'&&all.length>2?table(list):photos(split?list.filter(w=>!w.featured):list)}`;
  };
  const page=key=>{
    const p=PAGES[key];
    return (p?`<div class="page"><h1>${esc(pick(p.title))}</h1>${p.text?`<p>${esc(pick(p.text))}</p>`:''}${p.shows?`<ul class="shows">${p.shows.map(s=>`<li><span>${esc(pick(s[0]))}</span><div><h2>${esc(pick(s[1]))}</h2><span>${esc(pick(s[2]))}</span></div></li>`).join('')}</ul>`:''}</div>`:cover())+
      `<section id="works" data-page="${key}" tabindex="-1" aria-label="${t('作品圖片','Pieces')}">${section(key)}</section>`;
  };
  const menuOf=w=>Object.keys(PAGES).find(k=>PAGES[k].has(w));
  const work=slug=>{
    const i=WORKS.findIndex(w=>w.slug===slug);
    const n=WORKS.length,w=WORKS[i],prev=WORKS[(i-1+n)%n],next=WORKS[(i+1)%n];
    // a wide first photo leads at full width; the others follow in filled rows
    const im=w.images, wide=!w.pair&&(im[0].w/im[0].h>1.1||im.length===1), sets=[...(wide?[[im[0]]]:[]),...rows(im.slice(wide?1:0),ratio,()=>2.8)];
    const shot=m=>{const k=im.indexOf(m);return `<figure class="r${Math.round(ratio(m)*100)}"><img src="/${m.src}" alt="${esc(of(w,'title')+t('，',', ')+of(w,'kind')+t('，',', ')+of(w,'materials'))}${t('，圖片 ',', image ')}${k+1}" width="${m.w}" height="${m.h}" ${k?'loading="lazy"':''}>${m.cap?`<figcaption>${esc(pick(m.cap))}</figcaption>`:''}</figure>`;};
    return `<article class="work">
      <div class="text"><h1${/[A-Za-z]{2}/.test(w.zh.title)?' class="mix"':''}>${esc(of(w,'title'))}</h1><div>
        <p class="lead">${esc(of(w,'title')+of(w,'headline'))}</p>
        <dl><div><dt>${t('材料','Material')}</dt><dd>${esc(of(w,'materials'))}</dd></div><div><dt>${t('年份','Year')}</dt><dd>${esc(w.year)}</dd></div><div><dt>${t('類別','Type')}</dt><dd>${esc(of(w,'kind'))}</dd></div></dl>
        ${w.notes.map(n=>`<p>${esc(t(n.zh||n.text,n.text))}</p><p class="src">${when(n.date)}${t('，節錄自 ',', translated from ')}<a href="${IG}p/${n.shortcode}/" target="_blank" rel="noopener">${t('Instagram 帖子','the Instagram post')}</a></p>`).join('')}
        ${w.partner==='mokuomo'?`<p class="src">${t('與香港品牌 <a href="https://www.mokuomo.com/zh/blogs/designers/demian" target="_blank" rel="noopener">Mokuomo 目木生活</a>合作。相片由 Demian Yuen 與 Mokuomo 共同拍攝。','Made in collaboration with the Hong Kong brand <a href="https://www.mokuomo.com/blogs/designers/demian" target="_blank" rel="noopener">Mokuomo</a>. Photographs by Demian Yuen and Mokuomo together.')}</p>`:''}
        ${PAGES.shop.has(w)?`<a class="ask" href="${IG}studio_homotomo/" target="_blank" rel="noopener">${t('在 Instagram 查詢這件作品','Ask about this piece on Instagram')}</a>`:''}
      </div></div>
      <div class="shots">${sets.map(set=>row(set,ratio,shot,set.length===1&&ratio(set[0])>1.1?0:1.5)).join('')}</div>
    </article>
    <nav class="pn" aria-label="${t('上一件和下一件作品','Previous and next work')}"><a href="${workUrl(prev)}"><small>${t('上一件','Previous')}</small><span>${esc(of(prev,'title'))}</span></a><a href="${workUrl(next)}"><small>${t('下一件','Next')}</small><span>${esc(of(next,'title'))}</span></a></nav>`;
  }
  const NOTES=[
    {t:'We hope to make objects with humanity, objects that carry human warmth. That is one of the reasons Studio Homotomo began.',w:'free-pricing',n:'Free Pricing Project',y:'2019',sc:'B2TOp7SgUlI',z:'我們希望能夠製作具有人性，具有人的溫度的器物，這是成立好木多磨其中的初心。'},
    {t:'I love hugging people, because in a hug I feel a kind of communication between people that goes beyond words.',w:'hug-armchair',n:'Hug Armchair',y:'2021',sc:'CSwQjl-pswZ',z:'我十分喜歡跟人擁抱，因為擁抱時，深深感覺到人與人之間超越言語的溝通。'},
    {t:'Mountains are born of the earth, and to the earth they return. In living, people and nature live together, lean on one another, and draw life from each other’s character. I think this is the feeling I want to bring to people through objects.',w:'hill-chair',n:'Hill Chair',y:'2021',sc:'CO7sUl2A_Kb',z:'山生於土地，也歸於土地。在生的過程裡，人與自然一起活著，彼此相互依靠著，並從大家的個性中獲得生命能量，想來這便是我想透過器物所帶給人的感受了吧。'},
    {t:'Sometimes you talk a lot and I listen; or I talk, and you listen patiently too; and sometimes we are both silent, and still we look at each other.',w:'round-tables',n:'A Family of Walnut and Oak Tables',y:'2021',sc:'CW5xoW0PmOJ',z:'有時候你們說得多時，我便在聽；或是我在說時，你們也耐心在聽；也有時候是彼此也在沉默著，但仍然凝視著對方。'},
    {t:'The negative space between the shelves is key to how the eye feels a space. Everything in horizontal balance gives people a sense of steadiness and calm.',w:'begonia-walnut-cabinet',n:'Begonia Glass Walnut Cabinet',y:'2021',sc:'CSJRDjJpROv',z:'層板與層板之間形成的負空間對人的視覺起了很關鍵的空間感受，一切橫向平衡的事物，能給予人平穩安心的感覺。'},
    {t:'As our times are, so are our chairs.',w:'high-chair',n:'High Chair',y:'2022',sc:'CdwZ2lfP2i4',z:'我們的時代怎樣，我們的椅子便是怎樣。'},
    {t:'Something of their character and their thoughts stays behind in the studio. You cannot see it, yet you can feel that it is there, like breath, flickering among murmurs.',w:'duomo-hug-chair',n:'Homotomo Hug Chair',y:'2022',sc:'CjzselBPYhW',z:'他們的個性、特質與心念也會留在工作室裡頭，那是看不到的，卻又讓人感知到存在的東西，像氣一樣，閃爍在呢喃囈語間。'},
    {t:'I gave the studio one rule: if I can carry it in my arms, I can make it. If I can’t, I won’t.',w:'beacon-cabinet',n:'Beacons Everywhere',y:'2022',sc:'CaYzrpyv6rG',z:'給工作室定下規則，只要是一個小磨能抱得起的，便能作，抱不起的，便不作了。'},
    {t:'Little pieces of wood do not swing like the Hang Seng Index. At least your hands can hold them tight, and the wood wraps around your heart in turn, and steadies it.',w:'love-marks',n:'Marks to Find Each Other in the Next Life',y:'2024',sc:'C3UuZIZxLO8',z:'小木頭不會像恆指股市指數那樣劇烈波動，至少你的雙手緊緊握住了它們，小木頭也同樣包裹著你的心靈，安穩著你的心靈。'},
    {t:'When I want to think something through, I start working with my hands. The flow comes, and the “answer” no longer has an answer. It all runs into the river called “time”.',w:'miss-mushroom',n:'Miss Mushroom',y:'2024',sc:'C3PcSPPP_uX',z:'當想「想」東西時，便動手。心流便出來，「答案」也不再有答案。它們通通都流進了去名為「時間」的河。'},
  ];
  const about=()=>{
    return `<section class="about">
      <figure><img src="/img/about-demian.jpg" alt="${t('Demian 在工作室天台，倚著親手造的大型白橡木龍貓仔','Demian on the workshop rooftop, leaning on a large white oak creature made in the studio')}" width="1440" height="1280"></figure>
      <div class="body"><h1>Demian Yuen</h1>
        ${t(`<p class="lead">香港藝術家，好木多磨工作室（Studio Homotomo）創辦人及家具設計師。工作室結合設計與科技。</p>
        <p>2018 年畢業於香港城市大學，取得創意媒體文學士學位。</p>
        <p>2020 年，創立好木多磨工作室，並主理其實驗部門至 2023 年。2021 年，參加了聯展「Made in Hong Kong」香港製工藝展，自此由家具設計轉向雕塑。</p>
        <p>現在是 AI 課程導師，同時探索功能性雕塑與雕塑性家具之間的界線。</p>`,`<p class="lead">Artist based in Hong Kong. Founder and Furniture Designer at Studio Homotomo, a design and technology studio.</p>
        <p>Demian graduated in 2018 with a Bachelor of Arts in Creative Media from City University of Hong Kong.</p>
        <p>Demian founded Studio Homotomo in 2020 and ran its labs division until 2023. In 2021 came the co-exhibition &ldquo;Made in Hong Kong&rdquo; Arts &amp; Crafts Exhibition, and from there a turn from furniture design toward sculpture.</p>
        <p>Demian now teaches AI courses, while exploring the boundary between functional sculpture and sculptural furniture.</p>`)}
        <p><a href="${IG}studio_homotomo/" target="_blank" rel="noopener">@studio_homotomo</a></p></div>
    </section>
    <section class="quote"><p>${t('希望透過創作，為世界帶來一點溫暖。','Through making, I hope to bring a little warmth to the world.')}</p><img src="/img/about-three-elephants.jpg" alt="${t('圓木椅上的三隻胡桃木小象','Three small walnut elephants on a round wooden stool')}" width="1440" height="810" loading="lazy"></section>
    <section class="notes"><h2>${t('工作室札記','From the workshop')}</h2><p>${t('節錄自我的 Instagram 帖子。','Words from my Instagram posts, translated from Chinese.')}</p>
      <ol>${NOTES.map(n=>`<li><p>${esc(t(n.z,n.t))}</p><span class="by"><a href="${workUrl(get(n.w))}">${esc(of(WORKS.find(w=>w.slug===n.w),'title'))}</a>${t('，',', ')}${n.y}${t('，',', ')}<a href="${IG}p/${n.sc}/" target="_blank" rel="noopener">Instagram</a></span></li>`).join('')}</ol></section>`;
  }
// Two text pages for people who arrive with a question. Every statement comes from Demian's own
  // posts or from the works on this site; prices, lead times and stock are left out on purpose.
  const ask=(zh,en)=>`<a href="${IG}studio_homotomo/" target="_blank" rel="noopener">${t(zh,en)}</a>`;
  const shelf=(slugs,label)=>`<section aria-label="${label}">${photos(slugs.map(get))}</section>`;
  // The gift page is arranged by who the piece was for. Only pieces already made; it does not offer to take orders.
  const OCCASIONS=[
    ['names',['刻上名字或一句話','Engraved with a name or a line'],['owls-on-the-moon','moon-rabbits'],()=>t(`${link('owls-on-the-moon')}是一家三口的貓頭鷹，各自刻上名字，拼合起來才成為一體。${link('moon-rabbits')}以日文刻上「來世也會再愛你」的意思。`,`${link('owls-on-the-moon')} is a family of three owls, each with a name, that fit together into one. ${link('moon-rabbits')} is engraved in Japanese with “I will love you again in the next life.”`)],
    ['couples',['送給情侶和伴侶','For a partner'],['love-marks','godzilla'],()=>t(`${link('love-marks')}是一對刻了字的楓木兔子，給相信愛能跨越時間的人。${link('godzilla')}是一位朋友送給伴侶的禮物。`,`${link('love-marks')} is a pair of engraved maple rabbits, for people who believe love outlasts time. ${link('godzilla')} was a gift from a friend to their partner.`)],
    ['children',['送給寶寶和小朋友','For a baby or a child'],['baby-cot','maple-bench-and-stool'],()=>t(`${link('baby-cot')}由一位媽媽為寶寶訂造。${link('maple-bench-and-stool')}為一家三口而造，小椅子造得圓圓的，給寶寶坐。`,`${link('baby-cot')} was ordered by a mother for her baby. ${link('maple-bench-and-stool')} was made for a family of three, with a rounded little stool for the baby.`)],
    ['cats',['送給貓貓和養貓的人','For a cat, and the people who live with one'],['hill-chair-and-cat','cat-tub'],()=>t(`${link('hill-chair-and-cat')}給同住的貓貓留了一個皮革座位，${link('cat-tub')}是第一件為貓貓造的木器。`,`${link('hill-chair-and-cat')} keeps a leather seat for the cat of the house. ${link('cat-tub')} was the first piece made for a cat.`)],
    ['friends',['送給朋友','For a friend'],['elephants-on-cloud','whale-ferry','hill-vases'],()=>t(`${link('elephants-on-cloud')}按一位朋友仔的想法而造，小象可以騎在大象身上。${link('whale-ferry')}為一位科學家而作。${link('hill-vases')}最初是答謝朋友的手信。`,`${link('elephants-on-cloud')} followed a friend’s idea, a little elephant that can ride on the big one. ${link('whale-ferry')} was made for a scientist. ${link('hill-vases')} began as thank-you gifts for friends.`)],
  ];
  const giftFaq=()=>[
    [t('好木多磨做過哪些訂製禮物？','What custom gifts has Studio Homotomo made?'),t(`例如朋友送給伴侶的${link('godzilla')}、媽媽為寶寶訂造的${link('baby-cot')}，以及按朋友仔的想法而造的${link('elephants-on-cloud')}。每件都在香港手造。`,`Among others, ${link('godzilla')} for a partner, ${link('baby-cot')}, ordered by a mother, and ${link('elephants-on-cloud')}, made from a friend’s idea. Each was made by hand in Hong Kong.`)],
    [t('木製禮物可以刻上什麼？','What can be engraved on a wooden gift?'),t(`做過的有名字，也有一句話。${link('love-marks')}和${link('owls-on-the-moon')}刻上名字，${link('moon-rabbits')}刻上一句日文。`,`Past pieces carry names or a short line. ${link('love-marks')} and ${link('owls-on-the-moon')} have names; ${link('moon-rabbits')} has a line in Japanese.`)],
    [t('這些禮物用什麼木材？','Which woods were used for these gifts?'),t('刻字的兔子和貓頭鷹用楓木，顏色淺，字看得清楚。雲上的大象用胡桃木，顏色較深。','The engraved rabbits and owls are maple, a pale wood that shows the lettering clearly. The elephants on the cloud are walnut, which is darker.')],
    [t('怎樣查詢這些作品？','How do I ask about a piece?'),t(`歡迎${ask('在 Instagram 聯絡我','')}。`,`You are welcome to ${ask('','contact me on Instagram')}.`)],
  ];
  const giftList=()=>OCCASIONS.flatMap(o=>o[2]).map(get);
  const gifts=()=>`<div class="page"><h1>${t('木製禮物','Wooden Gifts')}</h1><p>${t('在香港手造的木製禮物和訂製禮物，這裡是做過的作品和它們的故事。','Custom and personalised wooden gifts, made by hand in Hong Kong. These are pieces already made, and the stories behind them.')}</p>
      <nav class="jump" aria-label="${t('禮物分類','Kinds of gift')}">${OCCASIONS.map(o=>`<a href="#${o[0]}">${pick(o[1])}</a>`).join('')}</nav></div>
    ${OCCASIONS.map(o=>`<section class="occ" id="${o[0]}"><div><h2>${pick(o[1])}</h2><p>${o[3]()}</p></div>${photos(o[2].map(get),false,true)}</section>`).join('')}
    <section class="guide ask-gift" aria-label="${t('常見問題','Questions')}">${giftFaq().map(([q,a])=>`<div><h2>${q}</h2><p>${a}</p></div>`).join('')}</section>`;
  // [question, answer] in the current language; the answers may hold links
  const faq=()=>{
    const n=k=>WORKS.filter(PAGES[k].has).length;
    return [
      [t('好木多磨是一間怎樣的工作室？','What is Studio Homotomo?'),t('好木多磨（Studio Homotomo）是香港的木雕和木工藝工作室。藝術家及家具設計師 Demian Yuen 2019 年開始創作，2020 年成立好木多磨工作室，以手工製作木雕、家具和木器。','Studio Homotomo (好木多磨) is a wood craft and wood carving studio in Hong Kong. Artist and furniture designer Demian Yuen began making work in 2019 and founded the studio in 2020. It makes wooden sculpture, furniture and wooden objects by hand.')],
      [t('Demian Yuen 是誰？','Who is Demian Yuen?'),t(`Demian Yuen 是香港藝術家和家具設計師，好木多磨工作室的創辦人，畢業於香港城市大學。作品包括木雕塑、小木雕和手工家具。詳見<a href="${to('/about')}">關於</a>。`,`Demian Yuen is a Hong Kong artist and furniture designer, the founder of Studio Homotomo, and a graduate of City University of Hong Kong. The work includes wooden sculpture, small carvings and handmade furniture. See <a href="${to('/about')}">About</a>.`)],
      [t('好木多磨的創作理念是什麼？','What is the idea behind the work?'),t(`把日常的家具轉化為雕塑，探索家具的功能性與雕塑之美的界線。${link('in-the-same-boat')}和${link('hill-chair')}都是例子。`,`To turn everyday furniture into sculpture, and to explore the line between the function of furniture and the beauty of sculpture. ${link('in-the-same-boat')} and ${link('hill-chair')} are two examples.`)],
      [t('工作室做過什麼作品？','What has the studio made?'),t(`這個網站收錄了 ${WORKS.length} 件作品：<a href="${to('/furniture')}">椅子、櫃子和桌子等家具</a>，以及<a href="${to('/works')}">木雕塑、小木雕與花器</a>。`,`This site shows ${WORKS.length} pieces: <a href="${to('/furniture')}">furniture such as chairs, cabinets and tables</a>, and <a href="${to('/works')}">wooden sculpture, small carvings and vessels</a>.`)],
      [t('用什麼木材？','Which woods are used?'),t('最常用的是胡桃木、楓木和白橡木，也用過櫸木、紅橡木、櫻桃木、紅檀和柚木，還有從 Y·PARK 回收的大葉桉木。每件作品的頁面都寫明材料。','Mostly walnut, maple and white oak. Beech, red oak, cherry, padauk and teak also appear, and swamp mahogany eucalyptus reclaimed from Y·PARK. Each piece lists its materials on its own page.')],
      [t('有適合送禮的木製品嗎？','Are there wooden pieces that suit a gift?'),t(`有。刻上名字的楓木兔子、一家三口的貓頭鷹，都是例子，可以看<a href="${to('/gifts')}">木製禮物</a>一頁。`,`Yes. Maple rabbits with engraved names and a family of three owls are two examples. See <a href="${to('/gifts')}">Wooden Gifts</a>.`)],
      [t('作品曾在哪裡展出？','Where has the work been shown?'),t(`包括「Made in Hong Kong」香港製工藝展（2021 年）、喃 × 好木多磨微展覽「在廢墟尋找重生」（2021 年）和金鐘統一中心（2023 年）。詳見<a href="${to('/exhibitions')}">展覽</a>。`,`Among others, the “Made in Hong Kong” Arts &amp; Crafts Exhibition (2021), the micro-exhibition “Searching for Rebirth in the Ruins” with Nam Nam (2021), and United Centre in Admiralty (2023). See <a href="${to('/exhibitions')}">Exhibitions</a>.`)],
      [t('怎樣聯絡工作室？','How do I reach the studio?'),t(`歡迎在 Instagram 聯絡我：${ask('@studio_homotomo','')}。`,`You are welcome to contact me on Instagram: ${ask('','@studio_homotomo')}.`)],
    ];
  };
  const studio=()=>`<div class="page"><h1>${t('香港木雕工作室','A Wood Carving Studio in Hong Kong')}</h1><p>${t('關於好木多磨的幾個問題。','A few questions about Studio Homotomo.')}</p></div>
    <div class="guide">${faq().map(([q,a])=>`<h2>${q}</h2><p>${a}</p>`).join('')}</div>
    ${shelf(['whale-on-cloud','hill-chair','sky-castle-guardian'],t('工作室作品','Work from the studio'))}`;
  return {PAGES,PATH,t,pick,to,of,esc,page,section,work,about,gifts,giftFaq,giftList,studio,faq,menuOf,workUrl};
}
if(typeof document==='undefined')module.exports=site;
else{
  // Links made before each piece had its own address: /#w-rambler, /#shop …
  const old=location.hash.slice(1), MOVED={shop:'/furniture',artworks:'/works',exhibitions:'/exhibitions',collaborations:'/collaborations',about:'/about'};
  const base=document.documentElement.lang==='en'?'/en':'';
  if(location.pathname==='/'||location.pathname==='/en'){
    if(Object.hasOwn(MOVED,old))location.replace(base+MOVED[old]);
    else if(/^w-[a-z0-9-]+$/.test(old))location.replace(base+'/works/'+old.slice(2));
  }
  // Filter and view buttons. The page arrives complete; the data is only fetched when a button needs it.
  const box=document.querySelector('#works[data-page]');
  if(box&&box.querySelector('.tools')){
    const lang=base?'en':'zh', msg=lang==='zh'?'未能載入作品，請重新整理頁面。':'Could not load the works. Please refresh the page.';
    let view='photos', group='All', data;
    const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){}};
    const draw=async focus=>{
      try{ data=data||await fetch('/works.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json();}); }
      catch(e){ if(!box.querySelector('.msg'))box.insertAdjacentHTML('afterbegin','<p class="msg" role="alert">'+msg+'</p>'); return; }
      box.innerHTML=site(data,lang,view,group).section(box.dataset.page);
      if(focus)[...box.querySelectorAll('.tools button')].find(b=>(b.dataset.view||b.dataset.group)===focus).focus({preventScroll:true});
    };
    box.addEventListener('click',e=>{
      const b=e.target.closest('.tools button'); if(!b)return;
      if(b.dataset.group)group=b.dataset.group;else{view=b.dataset.view;store('homotomo-view',view);}
      draw(b.dataset.group||view);
    });
    if(store('homotomo-view')==='list'){view='list';draw();}
  }
}
