import { ComponentTemplate, PageComponent } from '@/types';

export const componentTemplates: ComponentTemplate[] = [
  {
    type: 'header',
    label: 'Header',
    icon: 'Heading',
    defaultProps: {
      type: 'header',
      content: 'Your Heading Here',
      level: 1,
      alignment: 'center',
      color: '#000000',
    } as Partial<PageComponent>,
  },
  {
    type: 'text',
    label: 'Text Block',
    icon: 'Type',
    defaultProps: {
      type: 'text',
      content: 'Your text content goes here. Edit this to add your message.',
      fontSize: '16px',
      alignment: 'left',
      color: '#333333',
    } as Partial<PageComponent>,
  },
  {
    type: 'image',
    label: 'Image',
    icon: 'Image',
    defaultProps: {
      type: 'image',
      src: 'https://via.placeholder.com/800x400',
      alt: 'Placeholder image',
      width: '100%',
      height: 'auto',
      alignment: 'center',
    } as Partial<PageComponent>,
  },
  {
    type: 'button',
    label: 'Button',
    icon: 'MousePointerClick',
    defaultProps: {
      type: 'button',
      text: 'Click Me',
      link: '#',
      variant: 'primary',
      size: 'md',
      alignment: 'center',
    } as Partial<PageComponent>,
  },
  {
    type: 'form',
    label: 'Form',
    icon: 'FileText',
    defaultProps: {
      type: 'form',
      title: 'Contact Us',
      fields: [
        { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name', required: true },
        { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com', required: true },
        { id: 'message', label: 'Message', type: 'textarea', placeholder: 'Your message', required: false },
      ],
      submitText: 'Submit',
      submitAction: '#',
    } as Partial<PageComponent>,
  },
  {
    type: 'columns',
    label: '2 Columns',
    icon: 'Columns2',
    defaultProps: {
      type: 'columns',
      columnCount: 2,
      gap: 'md',
      distribution: 'equal',
      children: [],
    } as Partial<PageComponent>,
  },
  {
    type: 'columns',
    label: '3 Columns',
    icon: 'Columns3',
    defaultProps: {
      type: 'columns',
      columnCount: 3,
      gap: 'md',
      distribution: 'equal',
      children: [],
    } as Partial<PageComponent>,
  },
  {
    type: 'container',
    label: 'Container',
    icon: 'Square',
    defaultProps: {
      type: 'container',
      maxWidth: 'lg',
      padding: 'md',
      backgroundColor: '#ffffff',
      children: [],
    } as Partial<PageComponent>,
  },
];

export const createComponent = (template: ComponentTemplate, order: number): PageComponent => {
  const id = `${template.type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  return {
    ...template.defaultProps,
    id,
    type: template.type,
    order,
  } as PageComponent;
};
