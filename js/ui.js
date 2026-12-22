/* Navigation, footer converter and footer links */
(function(){
  var $=function(i){return document.getElementById(i)};
  var nav=$('nav'),menu=$('menu'),head=document.querySelector('header');

  /* Current page in the menu */
  var MAP={'#destinations':/^#(destinations|all-countries|study-\w\w)$/,'#india':/^#india$/,'#finder':/^#finder$/,'#calculator':/^#calculator$/,'#why':/^#why$/,'#contact':/^#contact$/};
  function mark(){[].forEach.call(nav.querySelectorAll(':scope>a,:scope>.dd>a'),function(a){var m=MAP[a.getAttribute('href')];if(m&&m.test(location.hash))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
  addEventListener('hashchange',mark);mark();
  function stick(){head.classList.toggle('stuck',scrollY>12)}
  addEventListener('scroll',stick,{passive:true});stick();
  function shut(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
  document.addEventListener('click',function(e){if(!head.contains(e.target)||e.target===head)shut()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){shut();menu.focus()}});
  nav.addEventListener('click',function(e){var a=e.target.closest('a,button');if(a&&!a.classList.contains('has'))shut()});

  /* Study Abroad menu: every destination, with its photo */
  var sub=nav.querySelector('.dd .sub');sub.className='sub mega';sub.innerHTML='';
  [].forEach.call(document.querySelectorAll('#destinations .dest'),function(d){
    var a=document.createElement('a'),t=document.createElement('span'),n=document.createElement('span');
    a.href=d.getAttribute('href');t.className='t';t.setAttribute('aria-hidden','true');t.style.backgroundImage=d.querySelector('.pic').style.backgroundImage;
    n.textContent=d.querySelector('.txt b').textContent;a.append(t,n);sub.appendChild(a);
  });

  /* Footer destinations open their own country page */
  var code={};[].forEach.call(document.querySelectorAll('#destinations .dest'),function(a){code[a.querySelector('.txt b').textContent.replace(/[()]/g,'')]=a.getAttribute('href')});
  [].forEach.call(document.querySelectorAll('.fcols a'),function(a){var h=code[a.textContent.trim()];if(h)a.href=h});

  /* CGPA / percentage converter */
  var gs=$('gs'),gm=$('gm'),cg=$('cg'),pc=$('pc'),out=$('gout'),last='cg';
  if(!gs)return;
  var M={x95:[function(g){return g*9.5},function(p){return p/9.5},'CGPA × 9.5'],
         m05:[function(g){return (g-.5)*10},function(p){return p/10+.5},'(CGPA − 0.5) × 10'],
         m075:[function(g){return (g-.75)*10},function(p){return p/10+.75},'(CGPA − 0.75) × 10'],
         x10:[function(g){return g*10},function(p){return p/10},'CGPA × 10']};
  function trim(n,d){return String(+n.toFixed(d))}
  function run(){
    var S=+gs.value,ten=S===10,k=ten?M[gm.value]:[function(g){return g/S*100},function(p){return p*S/100},'GPA ÷ '+S+' × 100'];
    $('gmw').hidden=!ten;cg.max=S;$('cgl').textContent=(ten?'CGPA':'GPA')+' (out of '+S+')';
    var src=last==='cg'?cg:pc,dst=last==='cg'?pc:cg,v=parseFloat(src.value),lim=last==='cg'?S:100;
    out.classList.remove('bad');
    if(src.value===''||isNaN(v)){dst.value='';out.textContent='Type in either box to convert. Results are approximate.';return}
    if(v<0||v>lim){dst.value='';out.classList.add('bad');out.textContent='Enter a number from 0 to '+lim+'.';return}
    var res=last==='cg'?Math.min(100,Math.max(0,k[0](v))):Math.min(S,Math.max(0,k[1](v)));
    dst.value=trim(res,2);
    out.innerHTML=last==='cg'?'<b>'+trim(v,2)+' / '+S+'</b> is about <b>'+trim(res,2)+'%</b>':'<b>'+trim(v,2)+'%</b> is about <b>'+trim(res,2)+' / '+S+'</b>';
    out.append(' using '+k[2]+'.');
  }
  cg.addEventListener('input',function(){last='cg';run()});pc.addEventListener('input',function(){last='pc';run()});
  gs.addEventListener('change',run);gm.addEventListener('change',run);run();
})();

/* Email links: computers open Gmail compose, phones open the mail app */
(function(){
  if(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent))return;
  [].forEach.call(document.querySelectorAll('a[href^="mailto:Info@maxconsultingservices.in"]'),function(a){
    a.href='https://mail.google.com/mail/?view=cm&fs=1&to=Info@maxconsultingservices.in';
    a.target='_blank';a.rel='noopener';
  });
})();
