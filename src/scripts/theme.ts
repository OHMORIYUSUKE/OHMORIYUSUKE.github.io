const themeButton = document.querySelector<HTMLButtonElement>('.theme-button');
const themeColor = document.querySelector('meta[name="theme-color"]');

const syncThemeColor = () => {
  const color = document.documentElement.classList.contains('dark') ? '#1b1d26' : '#ffffff';
  themeColor?.setAttribute('content', color);
};

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const useDarkTheme = savedTheme === 'dark' || (savedTheme === null && prefersDark);
document.documentElement.classList.toggle('dark', useDarkTheme);
syncThemeColor();

themeButton?.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
  localStorage.setItem(
    'theme',
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );
  syncThemeColor();
});
