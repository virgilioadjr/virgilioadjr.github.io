import { useState } from 'react';
import { ArrowDown, ArrowRight, Moon, Sun } from 'lucide-react';

function ConstructionScene() {
  return (
    <svg className="vad-blueprint" viewBox="0 0 820 570" role="img" aria-labelledby="blueprint-title blueprint-desc">
      <title id="blueprint-title">VAD.JR architectural construction blueprint</title>
      <desc id="blueprint-desc">The VAD.JR initials drawn as a monumental outlined structure with scaffolding, construction workers, a crane, and technical perspective guides.</desc>
      <defs>
        <pattern id="vad-hatch" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
          <path d="M0 0V8" className="blueprint-hatch" />
        </pattern>
      </defs>
      <g className="blueprint-guides">
        <path d="M18 438L410 30L802 438M40 470L410 110L780 470M30 438H790M70 490H750M100 120L740 520M710 105L110 520" />
        <path d="M75 100V470M140 72V478M210 120V480M280 92V480M350 120V480M420 80V480M490 115V480M560 90V480M630 115V480M700 70V480" />
        <path d="M55 175H770M45 250H785M35 325H790M45 400H780" />
        <path d="M72 92l-8 8m8-8 8 8M700 62l-8 8m8-8 8 8M40 438l-8-8m8 8 8-8M780 438l-8-8m8 8 8-8" />
      </g>
      <g className="blueprint-crane">
        <path d="M570 48L760 48L790 68L560 68Z M585 48L585 28L748 28L748 48M600 28L600 8L730 8L730 28M585 68L585 210M748 68L748 210M585 95L748 210M748 95L585 210" />
        <path d="M690 68V142M682 142H698L690 154L682 142M690 154V183" />
        <path d="M650 183L690 183L730 183L720 194H660Z" className="blueprint-fill" />
      </g>
      <g className="blueprint-letters">
        <text x="410" y="350" textAnchor="middle">VAD.JR</text>
        <path d="M125 360L125 220L185 220L185 360M230 360L230 220L290 220L290 360M335 360L335 220L395 220L395 360M440 360L440 220L500 220L500 360M545 360L545 220L605 220L605 360M650 360L650 220L710 220L710 360" />
        <path d="M125 220L155 190L185 220L230 220L260 190L290 220L335 220L365 190L395 220L440 220L470 190L500 220L545 220L575 190L605 220L650 220L680 190L710 220" />
        <path d="M125 360L155 390L185 360L230 360L260 390L290 360L335 360L365 390L395 360L440 360L470 390L500 360L545 360L575 390L605 360L650 360L680 390L710 360" />
        <path d="M155 190V390M260 190V390M365 190V390M470 190V390M575 190V390M680 190V390" />
      </g>
      <g className="blueprint-scaffold">
        {Array.from({ length: 8 }, (_, i) => {
          const x = 88 + i * 92;
          return <g key={x}><path d={`M${x} 180V450M${x + 78} 180V450M${x - 10} 180H${x + 88}M${x - 10} 270H${x + 88}M${x - 10} 360H${x + 88}M${x - 10} 450H${x + 88}M${x} 180L${x + 78} 270M${x + 78} 180L${x} 270M${x} 270L${x + 78} 360M${x + 78} 270L${x} 360M${x} 360L${x + 78} 450M${x + 78} 360L${x} 450`} /></g>;
        })}
        <path d="M78 450H740M95 468H725M115 486H705M100 180H725" />
      </g>
      <g className="blueprint-hatching">
        <path d="M145 228L165 248L165 330L145 310ZM250 228L270 248L270 330L250 310ZM355 228L375 248L375 330L355 310ZM460 228L480 248L480 330L460 310ZM565 228L585 248L585 330L565 310ZM670 228L690 248L690 330L670 310Z" fill="url(#vad-hatch)" />
      </g>
      <g className="blueprint-workers">
        <g transform="translate(205 385)"><circle cx="0" cy="0" r="8"/><path d="M-9 -2Q0 -16 9 -2M0 8V35M0 16L-13 28M0 16L13 27M0 35L-10 54M0 35L10 54" /></g>
        <g transform="translate(505 160)"><circle cx="0" cy="0" r="8"/><path d="M-10 -2Q0 -16 10 -2M0 8V34M0 17L-15 22M0 17L14 9M0 34L-10 52M0 34L10 52" /></g>
        <g transform="translate(670 390)"><circle cx="0" cy="0" r="8"/><path d="M-10 -2Q0 -16 10 -2M0 8V34M0 18L-14 27M0 18L14 25M0 34L-10 52M0 34L10 52" /></g>
        <path d="M185 440H225M485 210H525M650 445H690" />
      </g>
      <g className="blueprint-measurements">
        <path d="M95 160H725M95 152V168M725 152V168M95 475H725M95 467V483M725 467V483" />
        <text x="410" y="145" textAnchor="middle">VAD.JR / STRUCTURAL STUDY 01</text>
        <text x="410" y="515" textAnchor="middle">CONCEPT • FRAMEWORK • EXECUTION</text>
      </g>
    </svg>
  );
}

export default function HeroSection() {
  const [dark, setDark] = useState(false);
  return (
    <section id="intro" className={`vad-hero ${dark ? 'vad-hero-dark' : 'vad-hero-light'}`}>
      <div className="vad-hero-inner">
        <div className="vad-hero-copy">
          <div className="vad-hero-kicker"><span className="vad-mark">V</span><span>VAD.JR <i> / </i> DIGITAL BUILDER</span></div>
          <div className="vad-eyebrow"><span className="vad-live-dot" /> WORDPRESS DEVELOPMENT · TECHNICAL SEO</div>
          <h1>Building better<br /><em>web experiences.</em></h1>
          <p className="vad-intro">I’m Virgilio Delfin Jr. I build, maintain, and optimize WordPress websites with a focus on performance, technical SEO, and dependable digital experiences.</p>
          <div className="vad-actions">
            <a className="vad-button vad-button-primary" href="#case-studies">Explore my work <ArrowRight size={17} /></a>
            <a className="vad-button vad-button-secondary" href="#contact">Let’s talk</a>
          </div>
          <div className="vad-meta"><span>01 / 04</span><span className="vad-meta-line" /><span>DESIGNING · BUILDING · IMPROVING</span></div>
        </div>
        <div className="vad-hero-art">
          <div className="vad-art-label"><span>FIG. 01</span><span>IN PROGRESS — 50%</span></div>
          <ConstructionScene />
          <div className="vad-art-caption"><span>VAD.JR / INITIAL FRAMEWORK</span><span>EST. THROUGH ITERATION</span></div>
        </div>
      </div>
      <div className="vad-hero-bottom"><span>SCROLL TO EXPLORE</span><a href="#about" aria-label="Scroll to About section"><ArrowDown size={16} /></a><span>PHILIPPINES · AVAILABLE FOR REMOTE WORK</span></div>
      <button className="vad-theme-toggle" type="button" onClick={() => setDark((value) => !value)} aria-label={dark ? 'Switch hero to light mode' : 'Switch hero to dark mode'} title={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
        {dark ? <Sun size={16} /> : <Moon size={16} />}<span>{dark ? 'LIGHT' : 'DARK'}</span>
      </button>
    </section>
  );
}
