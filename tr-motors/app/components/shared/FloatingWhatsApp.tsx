'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function FloatingWhatsApp() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'fixed',
        bottom: 'clamp(16px, 4vw, 28px)',
        right: 'clamp(16px, 4vw, 28px)',
        zIndex: 900,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
      }}
    >
      <span
        className="hidden md:inline-block"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateX(0)' : 'translateX(8px)',
          transition: 'opacity 0.2s ease, transform 0.2s ease',
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '13px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: '#F5F5F5',
          background: 'var(--black-card)',
          border: '1px solid #222',
          padding: '8px 16px',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
        }}
      >
        Escribinos
      </span>

      <a
        href="https://wa.me/59891946795"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribinos por WhatsApp"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'var(--red)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: '0 4px 20px rgba(204,34,34,0.4)',
          transition: 'background 0.2s ease, transform 0.2s ease',
          transform: hovered ? 'scale(1.08)' : 'scale(1)',
        }}
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#F5F5F5" aria-hidden="true">
          <path d="M12.001 2.003c-5.523 0-10 4.477-10 10 0 1.749.464 3.437 1.343 4.928L2 22l5.223-1.372a9.94 9.94 0 004.778 1.218h.001c5.523 0 10-4.477 10-10 0-5.522-4.477-9.998-10.001-9.998zm.001 18.298a8.31 8.31 0 01-4.229-1.156l-.303-.18-3.1.813.826-3.026-.198-.312a8.29 8.29 0 01-1.28-4.437c0-4.582 3.729-8.31 8.31-8.31 4.581 0 8.309 3.728 8.309 8.31 0 4.581-3.727 8.298-8.335 8.298z" />
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        </svg>
      </a>
    </motion.div>
  );
}
