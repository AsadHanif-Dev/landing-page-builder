// Component Types
export type ComponentType = 'header' | 'text' | 'image' | 'button' | 'form';

export interface BaseComponent {
  id: string;
  type: ComponentType;
  order: number;
}

export interface HeaderComponent extends BaseComponent {
  type: 'header';
  content: string;
  level: 1 | 2 | 3 | 4 | 5 | 6;
  alignment: 'left' | 'center' | 'right';
  color: string;
}

export interface TextComponent extends BaseComponent {
  type: 'text';
  content: string;
  fontSize: string;
  alignment: 'left' | 'center' | 'right' | 'justify';
  color: string;
}

export interface ImageComponent extends BaseComponent {
  type: 'image';
  src: string;
  alt: string;
  width: string;
  height: string;
  alignment: 'left' | 'center' | 'right';
}

export interface ButtonComponent extends BaseComponent {
  type: 'button';
  text: string;
  link: string;
  variant: 'primary' | 'secondary' | 'outline';
  size: 'sm' | 'md' | 'lg';
  alignment: 'left' | 'center' | 'right';
}

export interface FormComponent extends BaseComponent {
  type: 'form';
  title: string;
  fields: FormField[];
  submitText: string;
  submitAction: string;
}

export interface FormField {
  id: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'textarea';
  placeholder: string;
  required: boolean;
}

export type PageComponent = 
  | HeaderComponent 
  | TextComponent 
  | ImageComponent 
  | ButtonComponent 
  | FormComponent;

// Page State
export interface PageState {
  components: PageComponent[];
  selectedComponentId: string | null;
}

// View Mode
export type ViewMode = 'desktop' | 'tablet' | 'mobile';

// Component Template for sidebar
export interface ComponentTemplate {
  type: ComponentType;
  label: string;
  icon: string;
  defaultProps: Partial<PageComponent>;
}
