import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MoveHorizontal, ArrowRight } from 'lucide-react';
import { Reveal } from '../common/MotionPrimitives';

export default function AmbianceSliderSection() {
  const [split, setSplit] = useState(52);

  return (
    <section className="py-10 lg:py-14 bg-white border-y border-border/70">
      <div className="container-editorial">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="eyebrow mb-1">Interior Studio</p>
              <h2 className="font-serif text-2xl sm:text-4xl text-secondary">
                Daylight vs. Evening Warmth
              </h2>
            </div>
            <Link
              to="/consultation"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-accent hover:text-secondary"
            >
              Plan Your Lighting & Layout <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative aspect-[16/9] sm:aspect-[21/9] overflow-hidden border border-border bg-secondary select-none">
            {/* Base Layer: Evening Warmth */}
            <img
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85"
              alt="Evening warm ambiance interior"
              className="w-full h-full object-cover brightness-[0.82] contrast-[1.08] sepia-[0.14]"
              draggable={false}
            />

            {/* Clipped Layer: Nordic Daylight */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85"
                alt="Nordic daylight interior"
                className="w-full h-full object-cover"
                draggable={false}
              />
            </div>

            {/* Labels */}
            <span className="absolute top-4 left-4 bg-white/90 text-secondary text-[10px] uppercase tracking-widest px-3 py-1.5 font-semibold pointer-events-none">
              Nordic Daylight
            </span>
            <span className="absolute top-4 right-4 bg-secondary/90 text-white text-[10px] uppercase tracking-widest px-3 py-1.5 font-semibold pointer-events-none">
              Evening Warmth
            </span>

            {/* Vertical Divider & Drag Handle */}
            <div
              className="absolute inset-y-0 w-0.5 bg-white shadow-elevated pointer-events-none"
              style={{ left: `${split}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-secondary shadow-elevated flex items-center justify-center border border-border">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>

            {/* Accessible Full-Overlay Range Input */}
            <input
              type="range"
              min={5}
              max={95}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              aria-label="Compare daylight and evening interior ambiance"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

