---
title: Tailwind CSS Integration Guide
date: 2024-01-20
description: Complete guide to integrating Tailwind CSS 4 with VitePress for modern, responsive styling.
tags:
  - Tailwind CSS
  - Styling
  - Tutorial
---

# Tailwind CSS Integration Guide

Tailwind CSS 4 brings a new CSS-first configuration system that makes it easier than ever to style your VitePress site.

## Installation

Install Tailwind CSS and the Vite plugin:

```bash
npm install -D tailwindcss@next @tailwindcss/vite
```

## Configuration

Add the Tailwind plugin to your VitePress config:

```typescript
import { defineConfig } from 'vitepress'
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
  // ... other config
})
```

## Create Tailwind CSS File

Create `.vitepress/theme/tailwind.css`:

```css
@import "tailwindcss";

@theme {
  --color-primary-500: #0ea5e9;
  --color-surface-50: #f8fafc;
  --color-surface-950: #020617;
}
```

## Import in Theme

Import the CSS file in your theme's `index.ts`:

```typescript
import './tailwind.css'
```

## Dark Mode Support

Tailwind CSS 4 supports dark mode out of the box. Use the `dark:` modifier:

```vue
<div class="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-50">
  Content here
</div>
```

## Custom Animations

Define custom animations in your CSS:

```css
@theme {
  --animate-fade-in: fadeIn 0.5s ease-out forwards;
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
}
```

Then use it in your components:

```vue
<div class="animate-fade-in">
  Animated content
</div>
```

## Best Practices

1. **Organize your utility classes** - Group related classes together
2. **Use custom colors** - Define a consistent color palette
3. **Leverage responsive modifiers** - Ensure mobile-first design
4. **Test dark mode** - Verify contrast and readability
5. **Optimize bundle size** - Use Tailwind's purging features

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com)
- [VitePress Theming Guide](https://vitepress.dev/guide/custom-theme)
