// This is a simple pass-through tag that helps IDEs provide syntax highlighting for JS strings
const js = (strings: TemplateStringsArray, ...values: any[]) => {
  return strings.reduce((result, string, i) => {
    return result + string + (values[i] || "")
  }, "")
}

const themeScriptLogic = js`
(function() {
  try {
    const theme = localStorage.getItem('theme');
    const supportDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    let finalTheme = theme;
    if (!finalTheme && supportDarkMode) finalTheme = 'dark';
    if (!finalTheme) finalTheme = 'light';
    document.documentElement.setAttribute('data-mode', finalTheme);
    document.documentElement.classList.toggle('dark', finalTheme === 'dark');
  } catch (e) {}
})();
`.trim()

export const ThemeScript = () => {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: themeScriptLogic,
      }}
    />
  )
}

export default ThemeScript
