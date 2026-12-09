// Basit, tutarlı çizgi ikonlar (24x24, stroke tabanlı). Harici kütüphane gerektirmez.
const p = (d: string) =>
  `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;

export const icons: Record<string, string> = {
  phone: p('<path d="M5 3.5h3.2l1.6 4-2 1.3a11 11 0 0 0 7.4 7.4l1.3-2 4 1.6V19a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 5.7 2 2 0 0 1 5 3.5Z"/>'),
  calendar: p('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/><path d="M8 14h3"/>'),
  pin: p('<path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  clock: p('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  instagram: p('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>'),
  whatsapp: p('<path d="M4 20l1.2-4A8.3 8.3 0 1 1 8.4 19L4 20Z"/><path d="M9 8.5c0 3.2 2.9 6.5 6.5 6.5l1-1.6-2-1-.9.9a5 5 0 0 1-2.4-2.4l.9-.9-1-2-1.6 1Z"/>'),
  arrow: p('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  check: p('<path d="M5 12.5l4.2 4L19 7"/>'),
  menu: p('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: p('<path d="M6 6l12 12M18 6 6 18"/>'),
  user: p('<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>'),
  spine: p('<path d="M12 2.5v19"/><rect x="8.5" y="3.5" width="7" height="3" rx="1.4"/><rect x="8" y="8.5" width="8" height="3" rx="1.4"/><rect x="8.5" y="13.5" width="7" height="3" rx="1.4"/><rect x="9.5" y="18.5" width="5" height="2.5" rx="1.2"/>'),
  hands: p('<path d="M7 12V6.5a1.5 1.5 0 0 1 3 0V11"/><path d="M10 10.5V5a1.5 1.5 0 0 1 3 0v5.5"/><path d="M13 10V6.5a1.5 1.5 0 0 1 3 0V13"/><path d="M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5A6.5 6.5 0 0 1 6 17.5L4 13.8a1.5 1.5 0 0 1 2.6-1.5L7 13"/>'),
  posture: p('<circle cx="12" cy="4.5" r="2"/><path d="M12 7.5v7M12 14.5l-3 6.5M12 14.5l3 6.5M7 10.5h10"/>'),
  sport: p('<circle cx="15" cy="4.5" r="2"/><path d="M5 11l4-3 4 1.5 2.5 3.5H19"/><path d="M13 9.5l-2.5 5 4 2.5-1.5 4.5"/><path d="M10.5 14.5 7 20.5"/>'),
  neuro: p('<path d="M9 4.5a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2.5 4.5A3 3 0 0 0 12 19V5.5A2.5 2.5 0 0 0 9 4.5Z"/><path d="M15 4.5a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2.5 4.5A3 3 0 0 1 12 19"/><path d="M12 10h2.5M9.5 13H12"/>'),
  home: p('<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>'),
  parking: p('<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5"/>'),
  wheelchair: p('<circle cx="10" cy="4" r="1.7"/><path d="M10 7v6h5l2.5 5.5"/><path d="M10 10h5"/><path d="M7.5 10.6A5.2 5.2 0 1 0 14.6 17"/>'),
  wc: p('<circle cx="7" cy="5" r="1.6"/><circle cx="17" cy="5" r="1.6"/><path d="M5 9h4l-.5 6H8v5H6v-5h-.5L5 9Z"/><path d="M15.5 9h3L20 15h-1.5v5h-3v-5H14L15.5 9Z"/><path d="M12 3v18"/>'),
  seat: p('<path d="M7 4v9h10"/><path d="M7 13l-1 7M17 13v7"/><path d="M4.5 9.5H7"/>'),
  clinic: p('<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M12 7.5v6M9 10.5h6"/><path d="M9.5 20.5v-3h5v3"/>'),
  family: p('<circle cx="7.5" cy="6" r="2.2"/><circle cx="16.5" cy="6" r="2.2"/><circle cx="12" cy="12.5" r="1.7"/><path d="M3.5 20v-5a4 4 0 0 1 7-2.6M20.5 20v-5a4 4 0 0 0-7-2.6"/><path d="M9.5 20v-2a2.5 2.5 0 0 1 5 0v2"/>'),
  shield: p('<path d="M12 3 5 6v5.5c0 4.4 3 7.9 7 9.5 4-1.6 7-5.1 7-9.5V6l-7-3Z"/><path d="m9 12 2.2 2.2L15.5 10"/>'),
  heart: p('<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z"/>'),
  chat: p('<path d="M4 5.5h16v10H9l-5 4v-14Z"/><path d="M8 9.5h8M8 12.5h5"/>'),
  target: p('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>'),
  info: p('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.2"/>'),
  chevron: p('<path d="m9 6 6 6-6 6"/>'),
};

export const icon = (name: string) => icons[name] ?? "";

/* ------------------------------------------------------------------
   Hizmet ikonları: ayrıntılı, iki tonlu (müşteri örneğine göre)
   ------------------------------------------------------------------ */
const S = 'stroke="#245c59" stroke-linecap="round" stroke-linejoin="round" fill="none"';
const F = 'fill="#bcd5ca"';
const svc = (d: string) =>
  `<svg class="svc-ico" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${d}</svg>`;

export const svcIcons: Record<string, string> = {
  spine: svc(`
    <g ${S} stroke-width="1.6">
      <path d="M11 17c-2 3-2 9 0 12M8 14c-3 5-3 13 0 18" opacity=".7"/>
      <path d="M36 17c2 3 2 9 0 12M39 14c3 5 3 13 0 18" opacity=".7"/>
    </g>
    <g ${S} stroke-width="1.7">
      <rect x="18.5" y="5.5" width="10" height="5" rx="2" ${F}/>
      <rect x="19.5" y="12" width="10" height="5" rx="2" ${F}/>
      <rect x="20" y="18.5" width="10" height="5" rx="2" ${F}/>
      <rect x="19.5" y="25" width="10" height="5" rx="2" ${F}/>
      <rect x="18.5" y="31.5" width="10" height="5" rx="2" ${F}/>
      <rect x="17.5" y="38" width="9" height="4.5" rx="2" ${F}/>
      <path d="M16.5 8h2M17.5 14.5h2M18 21h2M17.5 27.5h2M16.5 34h2M15.5 40.2h2"/>
      <path d="M28.5 8h2M29.5 14.5h2M30 21h2M29.5 27.5h2M28.5 34h2M26.5 40.2h2"/>
    </g>
    <g ${S} stroke-width="2"><path d="M40 4v7M36.5 7.5h7"/><path d="M8 37v7M4.5 40.5h7"/></g>`),
  sport: svc(`
    <g ${S} stroke-width="1.6" opacity=".75"><path d="M4 19h8M2.5 24h9M5 29h7"/></g>
    <circle cx="31" cy="8.5" r="3.8" fill="#bcd5ca" stroke="#245c59" stroke-width="1.7"/>
    <g ${S} stroke-width="3.2">
      <path d="M28.5 14.5 23.5 26"/>
      <path d="M27.5 16.5 20 18.5l-3.5-4"/>
      <path d="M27.5 16.5 33 21.5l4.5-3"/>
      <path d="M23.5 26 30 30.5l-2.5 8.5"/>
      <path d="M23.5 26 17.5 33l-6.5-.5"/>
    </g>
    <path d="M14 43h26" ${S} stroke-width="1.6"/>`),
  hands: svc(`
    <g ${S} stroke-width="1.7">
      <path d="M21 3.5v7.5c-1.8.4-3 1.8-3 3.5 0 1.3.7 2.4 1.8 3h8.4c1.1-.6 1.8-1.7 1.8-3 0-1.7-1.2-3.1-3-3.5V3.5" ${F}/>
      <path d="M19.8 21.5c-1.1.6-1.8 1.7-1.8 3 0 1.7 1.2 3.1 3 3.5V34h6v-6c1.8-.4 3-1.8 3-3.5 0-1.3-.7-2.4-1.8-3z" ${F}/>
      <path d="M15 14.5c-1.5 1.8-1.5 5.2 0 7M33 14.5c1.5 1.8 1.5 5.2 0 7" opacity=".7"/>
    </g>
    <g ${S} stroke-width="1.8">
      <path d="M5 25c0 8 4 15 12 18h4.5M8 24.5v5.5M11 25v6M14 26v6.5M17 27.5v6"/>
      <path d="M43 25c0 8-4 15-12 18h-4.5M40 24.5v5.5M37 25v6M34 26v6.5M31 27.5v6"/>
    </g>`),
  posture: svc(`
    <path d="M24 3v42" stroke="#245c59" stroke-width="1.3" stroke-dasharray="2 2.6" opacity=".55" fill="none"/>
    <circle cx="24" cy="8.5" r="3.8" fill="#bcd5ca" stroke="#245c59" stroke-width="1.7"/>
    <g ${S} stroke-width="3"><path d="M24 13.5v15M9 17.5h30M24 28.5l-5 14M24 28.5l5 14"/></g>
    <g ${S} stroke-width="1.6" opacity=".75"><path d="M14 24.5c-2 2-2 6 0 8M34 24.5c2 2 2 6 0 8"/><path d="M5.5 14v7M42.5 14v7"/></g>`),
  neuro: svc(`
    <g ${S} stroke-width="1.7">
      <path d="M24 10.5c-1.8-2.4-5.6-3.2-8.3-1.2-2.4-.2-4.7 1.6-5 4.1-2.6 1-3.9 4-2.7 6.6-2.1 1.8-2.2 5.1-.2 7 .1 2.7 2.4 4.8 5.1 4.7 1.2 2.4 4 3.6 6.6 2.7 1.5 1.2 3.3 1.3 4.5.6z" ${F}/>
      <path d="M24 10.5c1.8-2.4 5.6-3.2 8.3-1.2 2.4-.2 4.7 1.6 5 4.1 2.6 1 3.9 4 2.7 6.6 2.1 1.8 2.2 5.1.2 7-.1 2.7-2.4 4.8-5.1 4.7-1.2 2.4-4 3.6-6.6 2.7-1.5 1.2-3.3 1.3-4.5.6z" ${F}/>
      <path d="M24 10.5V35M15 15.5c2 .3 3.3 1.7 3.5 3.6M12.5 24c2.3-.6 4.4.2 5.5 2M17 30c1-1.6 2.6-2.3 4.3-2M33 15.5c-2 .3-3.3 1.7-3.5 3.6M35.5 24c-2.3-.6-4.4.2-5.5 2M31 30c-1-1.6-2.6-2.3-4.3-2"/>
    </g>
    <g ${S} stroke-width="2"><path d="M41 3v7M37.5 6.5h7"/></g>
    <path d="M4 42h11l3-5 4 9 3.5-7 2.5 3H44" ${S} stroke-width="1.8"/>`),
  home: svc(`
    <g ${S} stroke-width="1.9">
      <path d="M5 23 24 6.5 43 23"/>
      <path d="M10 19v23h28V19"/>
      <path d="M32 11V6h4v8.5"/>
      <path d="M20.5 25h7v4.5H32v7h-4.5V41h-7v-4.5H16v-7h4.5z" ${F}/>
    </g>`),
};
export const svcIcon = (name: string) => svcIcons[name] ?? icons[name] ?? "";
