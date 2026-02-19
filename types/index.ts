// Component Types
export type ComponentType = 'header' | 'text' | 'image' | 'button' | 'form' | 'container' | 'columns';

export interface BaseComponent {
  id: string;
  type: ComponentType;
  order: number;
  parentId?: string; // For nested components
}

// Container Component - holds columns or other components
export interface ContainerComponent extends BaseComponent {
  type: 'container';
  maxWidth: 'full' | 'lg' | 'md' | 'sm';
  padding: 'none' | 'sm' | 'md' | 'lg';
  backgroundColor: string;
  children: string[]; // IDs of child components
}

// Columns Component - creates grid layouts
export interface ColumnsComponent extends BaseComponent {
  type: 'columns';
  columnCount: 2 | 3 | 4;
  gap: 'sm' | 'md' | 'lg';
  distribution: 'equal' | '60-40' | '40-60' | '33-66' | '66-33';
  children: string[]; // IDs of child components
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
  | FormComponent
  | ContainerComponent
  | ColumnsComponent;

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
