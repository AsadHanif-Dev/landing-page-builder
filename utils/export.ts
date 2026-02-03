import { PageComponent } from '@/types';

export const generateHTML = (components: PageComponent[]): string => {
  const sortedComponents = [...components].sort((a, b) => a.order - b.order);
  
  const componentHTML = sortedComponents.map(component => {
    switch (component.type) {
      case 'header':
        return `    <h${component.level} style="text-align: ${component.alignment}; color: ${component.color};">${component.content}</h${component.level}>`;
      
      case 'text':
        return `    <p style="font-size: ${component.fontSize}; text-align: ${component.alignment}; color: ${component.color};">${component.content}</p>`;
      
      case 'image':
        return `    <div style="text-align: ${component.alignment};">
      <img src="${component.src}" alt="${component.alt}" style="width: ${component.width}; height: ${component.height};" />
    </div>`;
      
      case 'button':
        const buttonStyles = getButtonStyles(component.variant, component.size);
        return `    <div style="text-align: ${component.alignment};">
      <a href="${component.link}" style="${buttonStyles}">${component.text}</a>
    </div>`;
      
      case 'form':
        const formFields = component.fields.map(field => {
          if (field.type === 'textarea') {
            return `      <div style="margin-bottom: 1rem;">
        <label style="display: block; margin-bottom: 0.5rem;">${field.label}${field.required ? ' *' : ''}</label>
        <textarea name="${field.id}" placeholder="${field.placeholder}" ${field.required ? 'required' : ''} style="width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px;"></textarea>
      </div>`;
          }
          return `      <div style="margin-bottom: 1rem;">
        <label style="display: block; margin-bottom: 0.5rem;">${field.label}${field.required ? ' *' : ''}</label>
        <input type="${field.type}" name="${field.id}" placeholder="${field.placeholder}" ${field.required ? 'required' : ''} style="width: 100%; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px;" />
      </div>`;
        }).join('\n');
        
        return `    <form action="${component.submitAction}" method="POST" style="max-width: 500px; margin: 0 auto;">
      <h3>${component.title}</h3>
${formFields}
      <button type="submit" style="background-color: #3b82f6; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 4px; cursor: pointer;">${component.submitText}</button>
    </form>`;
      
      default:
        return '';
    }
  }).join('\n\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Landing Page</title>
  <style>
${generateCSS()}
  </style>
</head>
<body>
  <div class="container">
${componentHTML}
  </div>
</body>
</html>`;
};

const getButtonStyles = (variant: string, size: string): string => {
  const baseStyles = 'display: inline-block; text-decoration: none; border-radius: 4px; transition: all 0.3s;';
  
  const variantStyles = {
    primary: 'background-color: #3b82f6; color: white; border: none;',
    secondary: 'background-color: #6b7280; color: white; border: none;',
    outline: 'background-color: transparent; color: #3b82f6; border: 2px solid #3b82f6;'
  };
  
  const sizeStyles = {
    sm: 'padding: 0.5rem 1rem; font-size: 0.875rem;',
    md: 'padding: 0.75rem 1.5rem; font-size: 1rem;',
    lg: 'padding: 1rem 2rem; font-size: 1.125rem;'
  };
  
  return `${baseStyles} ${variantStyles[variant as keyof typeof variantStyles]} ${sizeStyles[size as keyof typeof sizeStyles]}`;
};

const generateCSS = (): string => {
  return `    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: system-ui, -apple-system, sans-serif;
      line-height: 1.6;
      color: #333;
      background-color: #f9fafb;
    }
    
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
    }
    
    h1, h2, h3, h4, h5, h6 {
      margin-bottom: 1rem;
      font-weight: 600;
    }
    
    h1 { font-size: 2.5rem; }
    h2 { font-size: 2rem; }
    h3 { font-size: 1.75rem; }
    h4 { font-size: 1.5rem; }
    h5 { font-size: 1.25rem; }
    h6 { font-size: 1rem; }
    
    p {
      margin-bottom: 1rem;
    }
    
    img {
      max-width: 100%;
      height: auto;
      display: block;
    }
    
    a:hover {
      opacity: 0.9;
      transform: translateY(-2px);
    }`;
};

export const downloadHTML = (html: string, filename: string = 'landing-page.html'): void => {
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
