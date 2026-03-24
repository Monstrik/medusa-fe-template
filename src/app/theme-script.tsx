/**
 * Theme Script Component
 * Initializes theme preference from localStorage or system preference
 * Must be rendered in the head to prevent FOUC (Flash of Unstyled Content)
 */
export function ThemeScript() {
  const themeScript = `
    (function() {
      try {
        var theme = localStorage.getItem('theme');
        var supportDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches === true;
        if (!theme && supportDarkMode) theme = 'dark';
        if (!theme) theme = 'light';
        document.documentElement.setAttribute('data-mode', theme);
        document.documentElement.classList.toggle('dark', theme === 'dark');
      } catch (e) {}
    })();
  `

  return (
    <script
      dangerouslySetInnerHTML={{
        __html: themeScript,
      }}
    />
  )
}

