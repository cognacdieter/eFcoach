const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900}});
await p.goto('file:///home/user/efcoach/index.html');await p.waitForTimeout(1200);
await p.evaluate(()=>{document.body.style.visibility='hidden';document.documentElement.style.background='transparent';document.body.style.background='transparent';
 const h=document.querySelector('h1');const cs=getComputedStyle(h),ef=getComputedStyle(h.querySelector('.efp'));
 const mk=(id,size,fs,bgR)=>{const d=document.createElement('div');d.id=id;d.style.cssText=`position:fixed;left:0;top:0;z-index:99999;width:${size}px;height:${size}px;background:radial-gradient(circle at 50% 40%,#16221c 0%,#0a0b0d 70%);border-radius:${bgR}px;display:flex;align-items:center;justify-content:center;font-family:${cs.fontFamily};font-weight:${cs.fontWeight};font-style:italic;font-size:${fs}px;letter-spacing:-.02em;line-height:1`;
  d.style.visibility='visible';d.innerHTML=`<span style="color:${ef.color};text-shadow:0 0 ${fs*.15}px ${ef.color}">L</span><span style="color:#fff;text-shadow:0 0 ${fs*.1}px rgba(61,255,160,.5)">C</span>`;document.body.appendChild(d);return d;};
 window._mk=mk;});
for(const [n,s,f,r] of [['icon-512',512,300,0],['preview',512,300,110]]){
 await p.evaluate(([n,s,f,r])=>{document.querySelectorAll('[id^=icon-],#preview').forEach(e=>e.remove());window._mk(n,s,f,r)},[n,s,f,r]);
 await p.locator('#'+n).screenshot({path:`/home/user/work/${n}.png`,omitBackground:true});}
await b.close();})();
