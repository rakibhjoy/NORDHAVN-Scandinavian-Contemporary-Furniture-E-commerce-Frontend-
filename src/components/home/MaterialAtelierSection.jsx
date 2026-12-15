import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, Package } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Reveal } from '../common/MotionPrimitives';

const MATERIALS = [
  {
    id: 'oak',
    name: 'European White Oak',
    origin: 'FSC Forests · Denmark & Germany',
    swatchHex: '#CBB191',
    finish: 'Plant-Based Matte Hardwax Oil',
    description:
      'Quarter-sawn white oak prized for its calm linear grain and golden warmth. Soap-washed or matte oiled for natural resistance against daily spills.',
    filterQuery: '/shop?material=Solid%20Oak',
    image:
      'https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'boucle',
    name: 'Belgian Wool Bouclé',
    origin: 'Flanders Looms · Belgium',
    swatchHex: '#E5DDD0',
    finish: '68,000 Martindale Rub Count',
    description:
      'Looped natural wool and cotton yarns woven for cloud-like tactility and architectural silhouette retention across modular sofas and lounge chairs.',
    filterQuery: '/category/sofas-sectionals',
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'travertine',
    name: 'Honed Roman Travertine',
    origin: 'Tivoli Quarries · Italy',
    swatchHex: '#DDD3C2',
    finish: 'Open-Pore Matte Mineral Seal',
    description:
      'Cut from solid limestone strata and softly honed to a velvet matte touch, revealing unique geological veining on every coffee table.',
    filterQuery: '/shop?material=Travertine',
    image:
      'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'walnut',
    name: 'American Black Walnut',
    origin: 'Appalachian Hardwood · USA',
    swatchHex: '#5B4030',
    finish: 'Hand-Rubbed Natural Oil',
    description:
      'Deep chocolate-umber heartwood with expressive cathedral grain, crafted into knife-edge dining tables and mortise-and-tenon bedroom joinery.',
    filterQuery: '/shop?material=Walnut',
    image:
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'leather',
    name: 'Cognac Aniline Leather',
    origin: 'Tuscany Tanneries · Italy',
    swatchHex: '#A6633C',
    finish: 'Vegetable-Tanned Full Grain',
    description:
      'Breathable full-grain hides tanned with tree-bark extracts—developing a supple, luminous amber patina over decades of living.',
    filterQuery: '/category/sofas-sectionals',
    image:
      'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=900&q=80',
  },
];

export default function MaterialAtelierSection() {
  const { showToast } = useStore();
  const [selected, setSelected] = useState(MATERIALS[0]);
  const [swatchRequested, setSwatchRequested] = useState(false);

  const handleRequestSwatches = () => {
    setSwatchRequested(true);
    showToast('Complimentary 5-piece Material Swatch Box reserved! (Demo)');
  };

  return (
    <section className="py-10 lg:py-14">
      <div className="container-editorial">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center bg-white border border-border p-5 sm:p-8">
            {/* Left Swatch Selector */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="eyebrow mb-1">Material Library</p>
                <h2 className="font-serif text-2xl sm:text-4xl text-secondary">
                  Signature Timbers & Textiles
                </h2>
              </div>

              {/* Interactive Swatch Chips */}
              <div className="flex flex-wrap gap-3">
                {MATERIALS.map((mat) => {
                  const active = mat.id === selected.id;
                  return (
                    <button
                      key={mat.id}
                      onClick={() => setSelected(mat)}
                      className={`flex items-center gap-2.5 px-3.5 py-2 border text-xs transition-all ${
                        active
                          ? 'border-secondary bg-primary font-semibold text-secondary shadow-sm'
                          : 'border-border bg-white text-muted hover:border-secondary'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-black/15 flex items-center justify-center shrink-0"
                        style={{ backgroundColor: mat.swatchHex }}
                      >
                        {active && <Check className="w-3 h-3 text-white drop-shadow" />}
                      </span>
                      <span>{mat.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Material Details */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="bg-primary border border-border/80 p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-xl text-secondary">{selected.name}</h3>
                    <span className="text-[11px] uppercase tracking-wider text-accent font-medium">
                      {selected.origin}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-secondary/80">
                    Finish: {selected.finish}
                  </p>
                  <p className="text-sm text-muted leading-relaxed">{selected.description}</p>
                </motion.div>
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to={selected.filterQuery}
                  className="btn-primary text-xs uppercase tracking-widest"
                >
                  Shop {selected.name.split(' ').slice(-1)[0]} Pieces{' '}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  onClick={handleRequestSwatches}
                  disabled={swatchRequested}
                  className="btn-secondary text-xs uppercase tracking-widest"
                >
                  <Package className="w-3.5 h-3.5" />
                  {swatchRequested ? 'Swatch Kit Reserved' : 'Order Free Swatch Box'}
                </button>
              </div>
            </div>

            {/* Right Texture Showcase */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3.3] overflow-hidden bg-primary border border-border">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selected.id}
                    src={selected.image}
                    alt={selected.name}
                    initial={{ opacity: 0.2, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-2.5 border border-border flex items-center gap-3">
                  <span
                    className="w-6 h-6 rounded-full border border-black/15"
                    style={{ backgroundColor: selected.swatchHex }}
                  />
                  <div>
                    <p className="text-xs font-semibold text-secondary">{selected.name}</p>
                    <p className="text-[10px] text-muted">{selected.finish}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

