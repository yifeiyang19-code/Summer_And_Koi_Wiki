(() => {
  const page = document.documentElement;
  const en = page.lang.startsWith('en');
  const controls = document.querySelector('.art-control');
  const button = controls?.querySelector('button');
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  let override;
  try { override = localStorage.getItem('wiki-icon-motion') } catch {}
  const update = () => {
    const play = override ? override === 'on' : !media.matches;
    page.classList.toggle('art-play',play);
    page.classList.toggle('art-still',!play);
    if (button) {
      button.textContent = play ? (en ? 'Pause icons' : '暂停图标动画') : (en ? 'Play icons' : '播放图标动画');
      controls.hidden = false;
    }
  };
  button?.addEventListener('click',()=>{
    override = page.classList.contains('art-play') ? 'off' : 'on';
    try { localStorage.setItem('wiki-icon-motion',override) } catch {}
    update();
  });
  media.addEventListener('change',update);
  update();
  for (const select of document.querySelectorAll('.art-form select')) {
    const variants = select.closest('.inventory-art').querySelectorAll('.art-piece');
    const activate = () => variants.forEach((piece,i) => {piece.hidden = i !== select.selectedIndex});
    select.addEventListener('change',activate);
    activate();
  }
  for (const el of document.querySelectorAll('.inventory-art [data-ticks]')) {
    const times = el.dataset.ticks.split(',').map(Number);
    const total = times.reduce((a,b)=>a+b,0);
    // Each nonuniform interval holds a complete frame until the following tick.
    const steps = times.map((_,i)=>{
      const start = times.slice(0,i).reduce((a,b)=>a+b,0);
      return i/times.length+' '+(start*100/total)+'% '+((start+times[i])*100/total)+'%';
    });
    el.style.animationTimingFunction = 'linear('+steps.join(',')+')';
  }
  const visible = new Set();
  let frame = 0, previous = -1;
  const play = () => {
    if (!frame && visible.size && page.classList.contains('art-play')) frame = requestAnimationFrame(draw);
  };
  function draw(now) {
    frame = 0;
    if (!page.classList.contains('art-play')) return;
    const tick = Math.floor(now*.06);
    if (tick !== previous) for (const canvas of visible) particles(canvas,tick);
    previous = tick;
    play();
  }
  function particles(canvas,tick) {
    const {width:w,height:h,dataset:opts} = canvas;
    const g = canvas.getContext('2d');
    g.clearRect(0,0,w,h);
    const phase = tick % opts.cycle / opts.cycle;
    const rx = Math.min(14,Math.max(3,w*.34)), ry = Math.min(15,Math.max(4,h*.35));
    const {cos,sin,PI}=Math;
    for (let i=0;i<+opts.count;i++) {
      const p = (phase+i/opts.count)%1, a = 2*PI*p;
      const charge = Math.max(0,1-Math.abs(p-.78)*12);
      const [dx,dy] = ({
        Feed:[2*p-1,.55-.85*p*p*(3-2*p)], Coil:[2*p-1,1-2*p+.25*sin(a)],
        Bottle:[.45*sin(a),.92-1.84*p], Gel:[.8*sin(a),-.44*cos(2*a)],
        Feast:[cos(a)*p,.6-1.65*p], Core:[sin(a)*(1-.55*p),cos(a)*(1-.55*p)], Wheel:[cos(a),sin(a)]
      })[opts.path];
      const x=Math.round(w/2+dx*rx), y=Math.round(h/2+dy*ry);
      const tint=opts.color==='violet' && i%2===0 ? [216,127,255] : [81,248,153];
      const rgb=tint.map((v,j)=>Math.round(v+([226,255,205][j]-v)*charge));
      g.fillStyle='rgb('+rgb.join(',')+')';
      g.globalAlpha=.48+.48*sin(PI*p);
      const size=charge>.5?3:2;
      g.fillRect(x-1,y-1,size,size);
      if (charge>.62) {
        g.globalAlpha=charge;
        g.fillRect(x+3,y,1,1);
        g.fillStyle='#e2ffcd';
        g.fillRect(x-1,y-4,2,2);
      }
    }
    if (+opts.count===4) {
      g.globalAlpha=1;
      g.fillStyle='#7fffd4';
      g.fillRect(Math.round(w/2+cos(phase*2*PI)*rx)-1,Math.round(h/2+.95*ry)-1,2,2);
    }
  }
  button?.addEventListener('click',play);
  media.addEventListener('change',play);
  if ('IntersectionObserver' in window) {
    const viewport = new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries) {
        target.classList.toggle('offscreen',!isIntersecting);
        const canvas=target.querySelector('canvas');
        if (canvas) isIntersecting ? visible.add(canvas) : visible.delete(canvas);
      }
      play();
    }, {rootMargin:'96px'});
    for(const piece of document.querySelectorAll('.art-piece')) viewport.observe(piece);
  }
})();
