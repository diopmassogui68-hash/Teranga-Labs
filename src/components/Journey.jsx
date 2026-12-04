import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

const limit = value => Math.min(1, Math.max(0, value));

function useScrollFrame(paint) {
  const root = useRef(null);
  useEffect(() => {
    const element = root.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    function render() {
      frame = 0;
      const top = element.getBoundingClientRect().top;
      const distance = element.offsetHeight - (element.firstElementChild?.offsetHeight || 0);
      paint(element, motion.matches ? 0 : limit(-top / Math.max(1, distance)));
    }
    function update() { if (!frame) frame = requestAnimationFrame(render); }
    render();
    window.addEventListener('scroll', update, { passive:true });
    window.addEventListener('resize', update);
    motion.addEventListener('change',update);
    return () => {
      window.removeEventListener('scroll',update); window.removeEventListener('resize',update);
      motion.removeEventListener('change',update); cancelAnimationFrame(frame);
    };
  }, [paint]);
  return root;
}

function paintJourney(el,p) {
  const zoom = limit(p / .65);
  const iris = limit((p - .36) / .52);
  el.style.setProperty('--zoom',1 + zoom * zoom * 4);
  el.style.setProperty('--intro',1 - limit(p / .28));
  el.style.setProperty('--lift',(-65 * zoom)+'px');
  el.style.setProperty('--iris',Math.pow(22,1-iris));
  el.style.setProperty('--paper',limit((p-.35)/.1));
  el.style.setProperty('--street',limit((p-.34)/.21));
  el.style.setProperty('--arrival',limit((p-.76)/.19));
}

export function Journey() {
  const root = useScrollFrame(paintJourney);
  return <section ref={root} className="journey"><div className="cinema">
    <img className="ocean" src="/art/horizon.jpg" fetchPriority="high" alt="Portail orange imaginaire face à l’Atlantique"/>
    <div className="street" aria-hidden="true"/>
    <div className="iris" aria-hidden="true"><svg viewBox="0 0 42 38" overflow="visible"><defs><mask id="window" maskUnits="userSpaceOnUse" x="-250" y="-250" width="550" height="550"><rect x="-250" y="-250" width="550" height="550" fill="white"/><image href="/art/tl.svg" width="42" height="38"/></mask></defs><rect x="-250" y="-250" width="550" height="550" fill="#fff" mask="url(#window)"/></svg></div>
    <div className="film-title"><p>Studio de design & développement</p><h1>Au-delà<br/>de l’écran<span>.</span></h1></div>
    <div className="arrival"><p>Téranga Labs</p><h2>Le numérique,<br/>depuis Dakar.</h2></div>
    <a className="film-scroll" href="#explorer"><ArrowDown size={18}/> Explorer le studio</a>
  </div></section>;
}

export function ReferenceHero({type}) {
  const studio = type === 'studio';
  return <section className={'reference '+type}>
    {studio ? <div className="cutout" aria-hidden="true"/> : <img className="door" src="/art/seuil.jpg" alt=""/>}
    <div className="reference-copy"><h1>{studio ? <>Pensé ici.<br/>Conçu pour<br/>vous.</> : <>Ouvrir de<br/>nouvelles<br/><span>possibilités.</span></>}</h1>
      <p>Sites web, applications mobiles,<br/>{studio?'data et automatisation.':'data & IA, automatisation.'}</p>
      <a className="black-button" href="/contact">Parlons projet <ArrowUpRight/></a>
    </div></section>;
}
