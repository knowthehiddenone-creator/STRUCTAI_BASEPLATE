/**
 * Tailwind Config
 * ------------------------------------------------------------------
 * Extracted verbatim from the original monolithic index.html
 * (source lines 26-61). No logic, formulas, clause references, or
 * behavior were altered during this extraction.
 * 
 * ------------------------------------------------------------------
 */

  tailwind.config = {
    theme: {
      extend: {
        colors: {
          canvas: '#F6F8FA',
          surface: '#FFFFFF',
          's2': '#F6F8FA',
          's3': '#EAEEF2',
          border: '#D0D7DE',
          'border-muted': '#E8EFF5',
          'text-primary': '#1F2328',
          'text-secondary': '#656D76',
          'text-muted': '#8C959F',
          accent: '#0969DA',
          'accent-hover': '#0860CA',
          'accent-subtle': '#DDF4FF',
          'accent-border': '#54AEFF',
          success: '#1A7F37',
          'success-subtle': '#DAFBE1',
          'success-border': '#4AC26B',
          warning: '#9A6700',
          'warning-subtle': '#FFF8C5',
          'warning-border': '#D4A72C',
          danger: '#CF222E',
          'danger-subtle': '#FFEBE9',
          'danger-border': '#FF8182',
        },
        fontFamily: {
          sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Helvetica', 'Arial', 'sans-serif'],
          mono: ['ui-monospace', 'SFMono-Regular', '"SF Mono"', 'Menlo', 'Consolas', 'monospace'],
        }
      }
    }
  }
