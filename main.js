const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W="5545999870082";
const liga=(a,t)=>{a.href=`https://wa.me/${W}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Tole Fitness e quero treinar aí. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.7);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// o nome da pessoa na faixa da logo
const Q={forca:["FORÇA","ganhar força"],folego:["FÔLEGO","ganhar fôlego"],energia:["ENERGIA","ter mais energia"],voltar:["DE VOLTA","voltar a treinar"]},T={manha:["DE MANHÃ","de manhã"],tarde:["À TARDE","à tarde"],noite:["À NOITE","à noite"]};
let q="forca",h="manha";const inp=$("#n"),en=$("[data-nome]"),toca=(e,c)=>{e.classList.remove(c);e.getBoundingClientRect();e.classList.add(c)};
const cabe=()=>{en.style.fontSize="77px";const w=en.getComputedTextLength();if(w>350)en.style.fontSize=77*350/w+"px";const f=parseFloat(en.style.fontSize);en.setAttribute("y",(365.3+f*.36).toFixed(1))};
const limpa=s=>s.replace(/[^\p{L}\p{M} '-]/gu,"").replace(/\s+/g," ").trimStart();
const monta=()=>{const n=limpa(inp.value).trim(),N=n.toLocaleLowerCase("pt-BR").replace(/(^|[ '-])\p{L}/gu,c=>c.toLocaleUpperCase("pt-BR")),t=(n||"Seu nome").toLocaleUpperCase("pt-BR");
if(en.textContent!=t){en.textContent=t;toca($(".ef"),"bate")}cabe();
for(const[s,v]of[["[data-alvo]",Q[q][0]],["[data-quando]",T[h][0]]]){const e=$(s);if(e.textContent!=v){e.textContent=v;toca(e,"troca");toca($(".ec"),"pulo")}}
$$("[data-q]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.q==q));$$("[data-h]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.h==h));
const f=`${N?`Sou ${N} e quero`:"Quero"} ${Q[q][1]} ${T[h][1]}.`;$("[data-frase]").textContent=f;liga($("[data-envia]"),`Olá! Vi o site da Tole Fitness. ${f} Como funciona?`)};
inp.addEventListener("input",()=>{const l=limpa(inp.value);if(l!=inp.value)inp.value=l;monta()});$("form").onsubmit=e=>{e.preventDefault();inp.blur()};
$$("[data-q]").forEach(b=>b.onclick=()=>{q=b.dataset.q;monta()});$$("[data-h]").forEach(b=>b.onclick=()=>{h=b.dataset.h;monta()});monta();document.fonts?.ready.then(cabe);
document.fonts?.load('900 77px "Big Shoulders Display"').then(cabe);
// horário de Toledo
const S=[[5,10.5],[14,22]],H={0:[],1:S,2:S,3:S,4:S,5:S,6:[[8,11],[14,17]]},ND=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],F=x=>`${Math.floor(x)}h${x%1?"30":""}`;
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),t=+p.hour+p.minute/60,o=H[d].find(([a,b])=>t>=a&&t<b),pr=H[d].find(([a])=>t<a);
let s;if(o)s=`até as ${F(o[1])} de hoje`;else if(pr)s=`abre hoje às ${F(pr[0])}`;else{let k=1;while(!H[(d+k)%7].length)k++;s=`abre ${k==1?"amanhã":ND[(d+k)%7]} às ${F(H[(d+k)%7][0][0])}`}
$("[data-est]").textContent=o?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s[0].toUpperCase()+s.slice(1);$("[data-status2]").textContent=(o?"Aberta agora, ":"Fechada agora, ")+s;$$(".luz").forEach(l=>l.classList.toggle("sim",!!o));
$$(".dias li").forEach(l=>{const e=l.dataset.d.split(",").includes(""+d);l.classList.toggle("hoje",e);let j=$(".ja",l);if(e&&o){if(!j){$(".tri",l).insertAdjacentHTML("beforeend",'<svg class="ja" viewBox="305 232 90 92"><use href="#cor"/></svg>');j=$(".ja",l)}j.style.left=Math.max(2,Math.min(97,(t-5)/17*100))+"%"}else j?.remove()})};hora();setInterval(hora,30000);
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});$$("[data-v]").forEach(e=>io.observe(e));
