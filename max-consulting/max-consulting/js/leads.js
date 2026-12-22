/* Sends every form on the site to your email through Web3Forms.
   The callback popup also still opens WhatsApp (handled in tools.js). */
(function(){
  var C=window.LEAD_CONFIG||{};
  function label(el){
    return el.getAttribute('aria-label')||el.getAttribute('placeholder')||
      (el.labels&&el.labels[0]&&el.labels[0].textContent.trim())||el.name||el.id||'Field';
  }
  function formTitle(f){
    var t=document.getElementById('poptitle');
    if(t&&f.closest('dialog')&&t.textContent.trim())return t.textContent.trim();
    var s=f.closest('section');var h=s&&s.querySelector('h1,h2');
    return (h&&h.textContent.trim())||f.id||'Website form';
  }
  document.addEventListener('submit',function(e){
    var f=e.target;if(!f||f.tagName!=='FORM'||f.id==='popform')return;
    if(!C.web3formsKey||C.web3formsKey.indexOf('PASTE')===0){console.warn('Lead email not sent: add your Web3Forms key in js/config.js');return;}
    var body={access_key:C.web3formsKey,subject:'New enquiry: '+formTitle(f)+' - '+(C.siteName||'Website'),from_name:C.siteName||'Website',form:formTitle(f),page:location.href};
    var n=0;
    [].forEach.call(f.elements,function(el){
      if(!el.name&&!el.id&&el.tagName!=='INPUT'&&el.tagName!=='SELECT'&&el.tagName!=='TEXTAREA')return;
      if(el.type==='submit'||el.type==='button'||el.type==='password'||el.type==='hidden'&&!el.value)return;
      if((el.type==='checkbox'||el.type==='radio')&&(!el.checked||!el.name))return;
      var v=(el.value||'').trim();if(!v)return;
      var k=label(el);if(body[k]!==undefined)k=k+' '+(++n);
      body[k]=v;
    });
    try{
      fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)})
        .then(function(r){return r.json()}).then(function(j){if(!j.success)console.error('Web3Forms:',j.message)}).catch(function(err){console.error('Lead email failed',err)});
    }catch(err){console.error(err)}
  },true);
})();
