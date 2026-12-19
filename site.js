(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
// menu
var b=$('.abre'),p=$('#painel');
function menu(on){p.classList.toggle('on',on);b.setAttribute('aria-expanded',on);b.setAttribute('aria-label',on?'Fechar menu':'Abrir menu');document.body.style.overflow=on?'hidden':''}
b.onclick=function(){menu(!p.classList.contains('on'))};
p.onclick=function(e){if(e.target.closest('a'))menu(false)};
addEventListener('keydown',function(e){if(e.key==='Escape'&&p.classList.contains('on')){menu(false);b.focus()}});
// mensagem do pedido
var det=$('#det'),msg=$('#msg'),env=$('#envia');
function monta(){
 var v=$$('.chips input:checked').map(function(i){return i.value}),d=det.value.trim().replace(/[.\s]+$/,'');
 var l=v.length>1?v.slice(0,-1).join(', ')+' e '+v[v.length-1]:v[0];
 var t='Oi! Vim pelo site da Amitié e quero '+(l?'pedir '+l:'fazer um pedido')+'.'+(d?' '+d.charAt(0).toUpperCase()+d.slice(1)+'.':'')+' O que tem hoje e qual o valor?';
 msg.textContent=t;env.href='https://wa.me/5519993692000?text='+encodeURIComponent(t)}
$$('.chips input').forEach(function(i){i.onchange=monta});det.oninput=monta;monta();
// frase: palavra por palavra
$$('.pal').forEach(function(e){var w=e.textContent.split(' ');e.textContent='';w.forEach(function(x,i){if(i)e.append(' ');var s=document.createElement('span');s.className='w';s.textContent=x;e.append(s)})});
if(!('IntersectionObserver' in window)){$$('.r,.w').forEach(function(e){e.classList.add('on')});return}
var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');o.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
$$('.r').forEach(function(e){o.observe(e)});
var fila=0,w=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;w.unobserve(e.target);var agora=performance.now();fila=Math.max(agora,fila+70);setTimeout(function(){e.target.classList.add('on')},fila-agora)})},{rootMargin:'0px 0px -30% 0px'});
$$('.w').forEach(function(e){w.observe(e)});
// item atual do menu
var s=new IntersectionObserver(function(es){es.forEach(function(e){var a=$('.nav ul a[href="#'+e.target.id+'"]');if(e.isIntersecting)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})},{rootMargin:'-45% 0px -55% 0px'});
$$('[data-sec]').forEach(function(e){s.observe(e)});
// barra do celular: some quando ja existe um botao principal na tela
var vis=new Set(),f=$('.fixo'),c=new IntersectionObserver(function(es){es.forEach(function(e){e.isIntersecting?vis.add(e.target):vis.delete(e.target)});f.classList.toggle('on',!vis.size)});
$$('[data-cta],footer,.monta,.prods .btn,.prova .btn,.duv details').forEach(function(e){c.observe(e)});
})();
