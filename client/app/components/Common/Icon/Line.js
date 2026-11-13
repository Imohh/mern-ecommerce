/**
 *
 * Line icons
 * One consistent 1.5px-stroke set for the storefront, replacing the
 * hotlinked icons8 images. All inherit `currentColor`.
 */

import React from 'react';

const Svg = ({ size = 22, className = '', children, title }) => (
  <svg
    className={`line-icon ${className}`}
    width={size}
    height={size}
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.5'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden={title ? undefined : 'true'}
    role={title ? 'img' : undefined}
  >
    {title && <title>{title}</title>}
    {children}
  </svg>
);

export const SearchLine = p => (
  <Svg {...p}>
    <circle cx='11' cy='11' r='7' />
    <path d='m20 20-3.5-3.5' />
  </Svg>
);

export const UserLine = p => (
  <Svg {...p}>
    <circle cx='12' cy='8' r='4' />
    <path d='M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7' />
  </Svg>
);

export const HeartLine = p => (
  <Svg {...p}>
    <path d='M12 20s-7.5-4.6-9.3-9.2C1.5 7.6 3.6 4.5 7 4.5c2 0 3.3 1.1 5 3 1.7-1.9 3-3 5-3 3.4 0 5.5 3.1 4.3 6.3C19.5 15.4 12 20 12 20Z' />
  </Svg>
);

export const BagLine = p => (
  <Svg {...p}>
    <path d='M5 8h14l-1 13H6L5 8Z' />
    <path d='M9 8V6a3 3 0 0 1 6 0v2' />
  </Svg>
);

export const MenuLine = p => (
  <Svg {...p}>
    <path d='M3 7h18M3 12h18M3 17h12' />
  </Svg>
);

export const CloseLine = p => (
  <Svg {...p}>
    <path d='M6 6l12 12M18 6 6 18' />
  </Svg>
);

export const ArrowLine = p => (
  <Svg {...p}>
    <path d='M5 12h14M13 6l6 6-6 6' />
  </Svg>
);

export const PlusLine = p => (
  <Svg {...p}>
    <path d='M12 5v14M5 12h14' />
  </Svg>
);

export const MinusLine = p => (
  <Svg {...p}>
    <path d='M5 12h14' />
  </Svg>
);

export const TrashLine = p => (
  <Svg {...p}>
    <path d='M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3' />
  </Svg>
);

export const EyeLine = p => (
  <Svg {...p}>
    <path d='M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z' />
    <circle cx='12' cy='12' r='3' />
  </Svg>
);

export const EyeOffLine = p => (
  <Svg {...p}>
    <path d='M3 3l18 18' />
    <path d='M10.6 5.1A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.6 8.5 2 12 2 12s3.6 7 10 7c1.9 0 3.5-.5 4.9-1.3' />
    <path d='M9.9 9.9a3 3 0 0 0 4.2 4.2' />
  </Svg>
);

export const InstagramLine = p => (
  <Svg {...p}>
    <rect x='3' y='3' width='18' height='18' rx='5' />
    <circle cx='12' cy='12' r='4' />
    <circle cx='17.5' cy='6.5' r='.6' fill='currentColor' />
  </Svg>
);

export const FacebookLine = p => (
  <Svg {...p}>
    <path d='M14 21v-8h3l.5-3.5H14V7.6c0-1 .3-1.7 1.8-1.7h1.8V2.8A24 24 0 0 0 15 2.6c-2.6 0-4.4 1.6-4.4 4.5v2.4H7.7V13h2.9v8' />
  </Svg>
);

export const WhatsappLine = p => (
  <Svg {...p}>
    <path d='M3.5 20.5 5 16a8.5 8.5 0 1 1 3.1 3.1Z' />
    <path d='M9 8.6c.2-.5.5-.6.8-.6h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.5.9 1.4 1.8 2.4 2.3.2.1.4.1.5-.1l.6-.7c.2-.2.3-.2.6-.1l1.6.7c.3.1.3.3.3.5 0 .9-.6 1.8-1.6 1.9-1 .1-2.6-.2-4.4-1.8-2.1-1.8-2.6-3.6-2.5-4.6 0-.5.3-.9.6-1.2Z' />
  </Svg>
);

export const MailLine = p => (
  <Svg {...p}>
    <rect x='3' y='5' width='18' height='14' rx='1' />
    <path d='m3 7 9 6 9-6' />
  </Svg>
);
