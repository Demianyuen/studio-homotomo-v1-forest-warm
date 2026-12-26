// Winter decoration: snow, and small wooden ornaments hanging from the top of the page.
// It stops by itself after 6 January 2027, Hong Kong time. To remove it for good, delete winter.js, winter.css and the script line in build.js.
(()=>{
  if(Date.now()>=Date.parse('2027-01-07T00:00:00+08:00'))return;
  const en=document.documentElement.lang==='en', calm=matchMedia('(prefers-reduced-motion:reduce)');
  const el=(h)=>{const t=document.createElement('template');t.innerHTML=h;return t.content.firstElementChild;};
  const css=document.createElement('link');css.rel='stylesheet';css.href=(document.currentScript.getAttribute('src')||'/winter.js').replace(/\.js.*$/,'.css');

  // Each ornament: outline, wood colour, darker grain colour, extra marks. Drawn in a 60 x 60 box, hung from 30,0.
  const RED='#a8322a',GRN='#4c7550',CRM='#ecd3a8',ball=(c,g)=>['M30 5a26 26 0 1 1-.01 0z',c,g,'<path d="M5 26q25 9 50 0v9q-25 9-50 0z" fill="'+CRM+'"/><path d="M14 11q7-8 16-8t16 8q-5 2-8 0-4 3-8 0-4 3-8 0-3 2-8 0z" class="sn"/>'];
  const O={
    moon:['M36 4a27 27 0 1 0 20 40A23 23 0 0 1 36 4z','#d9b27c','#c2955a','<path d="M32 6q-9-8-13-3t11 5zM32 6q7-10 12-6t-10 8z" fill="'+RED+'"/><path d="M31 7l-5 11 4-1 2 3 2-13z" fill="#8c2620"/><circle cx="32" cy="6.500" r="2.500" fill="#8c2620"/>'],
    elephant:['M8 56V31Q8 13 27 12h9q5-6 12-3 9 4 9 16v21q0 5 4 5v4q-9 1-9-8V35q-3 4-7 4v17H35V45q-7 3-15 0v11z','#6f4a30','#573721','<path d="M15 16q8-5 18-4l1 20q-10 4-19 1z" fill="'+RED+'"/><path d="M15 29.500q10 3 19-1l.2 4q-10 4-19.200 1z" fill="'+GRN+'"/><circle cx="48" cy="20" r="1.500" fill="#2c1a0e"/><path d="M36 14q-5 10 2 17 7-3 6-13" fill="none" stroke="#452a18" stroke-width="1.400"/>'],
    red:ball(RED,'#8c2620'),
    wreath:null,
    green:ball(GRN,'#3b5f40'),
    tree:['M30 3Q35 15 44 21q-4 1-6 0 5 10 13 15-4 2-7 1 5 9 13 14H34v7h-8v-7H3q8-5 13-14-3 1-7-1 8-5 13-15-2 1-6 0Q25 15 30 3z',GRN,'#3b5f40','<path d="M26 51h8v7h-8z" fill="#8a5d34"/><path d="M30-4l2.200 5 5.300.5-4 3.600 1.200 5.200-4.700-2.800-4.700 2.800 1.200-5.200-4-3.600 5.300-.5z" fill="#d8a441"/><g fill="'+RED+'"><circle cx="26" cy="19" r="2.200"/><circle cx="36" cy="28" r="2.200"/><circle cx="22" cy="35" r="2.200"/><circle cx="32" cy="42" r="2.200"/><circle cx="46" cy="46" r="2.200"/><circle cx="16" cy="47" r="2.200"/></g>'],
    rabbit:['M23 57Q9 57 10 43q1-10 11-14-5-4-3-11 1-4 4-6Q18 3 23 1q5 1 6 11 3-9 8-10 4 3-1 13 6 5 4 12-1 4-4 5 10 5 11 15 0 10-9 10z','#e3c598','#caa671','<circle cx="25" cy="20" r="1.300" fill="#5b4024"/><circle cx="34" cy="20" r="1.300" fill="#5b4024"/><path d="M27 24q2.500 2 5 0" fill="none" stroke="#5b4024" stroke-width="1.200" stroke-linecap="round"/><path d="M18 28q11 5 21 0l1.500 4.500q-12 5.500-24 .5z" fill="'+RED+'"/><path d="M32 33l6-1 3 13-6 1.500z" fill="'+RED+'"/>']
  };
  // The wreath: three rings of leaves, berries, and a bow. Always the same, so nothing jumps from page to page.
  const leaf=(i,m,R,c,t)=>{const a=i/m*360+t*4;return `<path d="M0 0q3.400-4.600 0-10.500-3.400 5.900 0 10.500" fill="${c}" transform="translate(30 31) rotate(${a}) translate(0 ${-R}) rotate(${t})"/>`;};
  const ring=(m,R,c,t)=>Array.from({length:m},(_,i)=>leaf(i,m,R,c,t)).join('');
  const wreath=()=>'<span class="orn wreath"><b></b><svg viewBox="0 0 60 60" width="60" height="60"><circle cx="30" cy="31" r="19.500" fill="none" stroke="#35573a" stroke-width="9"/>'+ring(22,21,'#3b5f40',48)+ring(22,20,'#4c7550',-40)+ring(20,17,'#5d8a5c',72)+ring(20,15.5,'#6f9c6b',105)+
    [20,62,100,140,222,262,300,338].map((a,i)=>`<circle r="${i%2?2.1:2.6}" fill="${i%3?RED:'#c4463a'}" transform="translate(30 31) rotate(${a}) translate(0 -20)"/>`).join('')+
    '<path d="M29 51l-5 11 4-1.500 2.500 3 1-12zM31 51l5 11-4-1.500-2.500 3-1-12z" fill="#8c2620"/><g fill="'+RED+'"><path d="M30 51q-5-7-10-5.500-2.500 5.500 0 9.500 5 1 10-4zM30 51q5-7 10-5.500 2.500 5.500 0 9.500-5 1-10-4z"/><circle cx="30" cy="51" r="2.600" fill="#c4463a"/></g></svg></span>';
  let n=0;
  const orn=k=>{if(!O[k])return wreath();const [d,c,g,x]=O[k],id='wn'+(n++);
    return `<span class="orn ${k}"><b></b><svg viewBox="0 0 60 60" width="60" height="60"><clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/><g clip-path="url(#${id})" fill="none" stroke="${g}" stroke-width="1" opacity=".6"><path d="M-2 12q18-8 34 0t32-2M-2 21q16-7 32 1t34-3M-2 31q20-7 33 0t33-2M-2 41q15-6 32 1t34-3M-2 51q20-7 33 0t33-2"/></g>${x}</svg></span>`;};
  document.querySelectorAll('.bar').forEach(b=>{const a=b.querySelector('.brand');if(a)a.after(el(`<div class="hang" aria-hidden="true">${Object.keys(O).map(orn).join('')}</div>`));});

  // Where the menu has dropped to a second line there is only room beside the name, so the threads get short.
  const room=()=>document.querySelectorAll('.bar').forEach(b=>{const n=b.querySelector('nav'),a=b.querySelector('.brand');if(!n||!a)return;b.classList.remove('two');b.classList.toggle('two',n.offsetTop>=a.offsetTop+a.offsetHeight-4);});
  addEventListener('resize',room);if(document.fonts)document.fonts.ready.then(room);

  // The snow lies on the lower edge of the cover photo and runs into the white page.
  const heroes=[...document.querySelectorAll('.hero')];
  heroes.forEach(h=>h.append(el('<svg class="drift" aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="none"><path d="M0 50Q160 8 340 36T700 30t300 6 200-14v60H0z" fill="#e6edf1"/><path d="M0 62q130-34 330-12t380-4 290 6 200-8v40H0z" fill="#fff"/></svg>')));

  // Snow. On the white pages it is pale blue and falls behind the photos and the text; on the cover it is white.
  const sky=(host,cls,rgb,size)=>{
    const c=el(`<canvas class="${cls}" aria-hidden="true"></canvas>`),x=c.getContext('2d');host.append(c);
    let W=0,H=0,F=[];
    const flake=top=>{const z=Math.random();return{x:Math.random()*W,y:top?-8:Math.random()*H,r:(1.3+z*z*3.4)*size,v:14+z*24,p:Math.random()*6.3,s:.3+Math.random()*.5,a:.45+z*.5,star:z>.72,t:Math.random()*3};};
    const fit=()=>{const w=c.clientWidth,h=c.clientHeight;if(w===W&&Math.abs(h-H)<90)return;W=w;H=h;const q=Math.min(devicePixelRatio||1,2);c.width=W*q;c.height=H*q;x.setTransform(q,0,0,q,0,0);F=Array.from({length:Math.min(85,Math.round(W*H/13000))},()=>flake());};
    return dt=>{fit();if(!W||c.getBoundingClientRect().bottom<0)return;x.clearRect(0,0,W,H);
      for(let i=0;i<F.length;i++){let f=F[i];f.y+=f.v*dt;f.p+=f.s*dt;f.t+=dt*.25;if(f.y>H+8)f=F[i]=flake(1);
        const X=f.x+Math.sin(f.p)*16;x.fillStyle=x.strokeStyle=`rgba(${rgb},${f.a})`;x.beginPath();
        if(f.star){x.lineWidth=1.1;for(let k=0;k<6;k++){const a=f.t+k*Math.PI/3,R=f.r*1.7,u=Math.cos(a),v=Math.sin(a);x.moveTo(X,f.y);x.lineTo(X+u*R,f.y+v*R);
            for(const e of [.6,-.6]){x.moveTo(X+u*R*.55,f.y+v*R*.55);x.lineTo(X+u*R*.55+Math.cos(a+e)*R*.38,f.y+v*R*.55+Math.sin(a+e)*R*.38);}}x.stroke();}
        else{x.arc(X,f.y,f.r,0,6.3);x.fill();}}};
  };
  let skies,on,last=0,id=0;
  const step=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;skies.forEach(s=>s(dt));id=requestAnimationFrame(step);};
  const btn=el(`<button type="button" class="snow-btn"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M12 2v20M3.300 7l17.400 10M3.300 17l17.400-10M9.500 3.500 12 6l2.500-2.500M9.500 20.500 12 18l2.500 2.500M3 10.500l3.500-1-1-3.500M21 13.500l-3.500 1 1 3.500M3 13.500l3.500 1-1 3.500M21 10.500l-3.500-1 1-3.500"/></svg></button>`);
  const set=v=>{on=v;document.documentElement.classList.toggle('no-snow',!v);const s=v?(en?'Stop the snow':'停止飄雪'):(en?'Let it snow':'飄雪');btn.setAttribute('aria-label',s);btn.title=s;
    cancelAnimationFrame(id);if(v){skies=skies||[sky(document.body,'snow','142,170,192',1),...heroes.map(h=>sky(h,'snow-in','255,255,255',1.15))];last=performance.now();id=requestAnimationFrame(step);}};
  const mem=v=>{try{if(v===undefined)return localStorage.getItem('homotomo-snow');localStorage.setItem('homotomo-snow',v);}catch(e){}};
  btn.addEventListener('click',()=>{set(!on);mem(on?'on':'off');});
  css.onload=()=>{room();document.body.append(btn);const m=mem();set(m?m==='on':!calm.matches);};
  document.head.append(css);
})();
