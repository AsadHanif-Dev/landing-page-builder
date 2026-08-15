import { PageComponent } from '@/types';

/**
 * A small example landing page loaded on a first visit.
 *
 * An empty canvas gives a first-time visitor nothing to react to and hides
 * every capability the builder has. Starting with real blocks on the canvas
 * shows the rendering, selection and property editing immediately, and it can
 * be cleared in one click from the toolbar.
 */
export function createStarterPage(): PageComponent[] {
  const id = (suffix: string) => `starter-${suffix}`;

  return [
    {
      id: id('eyebrow'),
      type: 'text',
      order: 0,
      content: 'NOW IN PRIVATE BETA',
      fontSize: '13px',
      alignment: 'center',
      color: '#2563EB',
    },
    {
      id: id('headline'),
      type: 'header',
      order: 1,
      content: 'Ship your landing page before lunch',
      level: 1,
      alignment: 'center',
      color: '#0F172A',
    },
    {
      id: id('subhead'),
      type: 'text',
      order: 2,
      content:
        'Drag blocks onto the canvas, edit them in the properties panel, and export clean HTML you can host anywhere. No build step, no lock-in.',
      fontSize: '18px',
      alignment: 'center',
      color: '#475569',
    },
    {
      id: id('cta'),
      type: 'button',
      order: 3,
      text: 'Start building',
      link: '#',
      variant: 'primary',
      size: 'lg',
      alignment: 'center',
    },
    {
      id: id('shot'),
      type: 'image',
      order: 4,
      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80&auto=format&fit=crop',
      alt: 'Dashboard showing conversion metrics',
      width: '100%',
      height: 'auto',
      alignment: 'center',
    },
    {
      id: id('section'),
      type: 'header',
      order: 5,
      content: 'Everything you need to launch',
      level: 2,
      alignment: 'center',
      color: '#0F172A',
    },
    {
      id: id('body'),
      type: 'text',
      order: 6,
      content:
        'Seven block types, responsive previews for desktop, tablet and mobile, and a one-click HTML export. Your work is saved to this browser as you go.',
      fontSize: '16px',
      alignment: 'center',
      color: '#475569',
    },
    {
      id: id('form'),
      type: 'form',
      order: 7,
      title: 'Request an invite',
      fields: [
        { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name', required: true },
        { id: 'email', label: 'Work email', type: 'email', placeholder: 'you@company.com', required: true },
      ],
      submitText: 'Request invite',
      submitAction: '#',
    },
  ];
}
