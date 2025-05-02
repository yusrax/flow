let themePreference = 'light'; // ✅ default to light

export const setThemePreference = (theme) => {
  themePreference = theme === 'dark' ? 'dark' : 'light';
};

const lightTheme = {
  background: '#F7F6F2',
  cardBackground: '#FFFFFF',
  textPrimary: '#333333',
  textSecondary: '#666666',
  priorityHigh: '#E63946',
  priorityMedium: '#F4A261',
  priorityLow: '#2A9D8F',
  priorityDefault: '#CCCCCC',
  primary: '#669BBC',
  secondary: '#A8C686',
  highlight: '#FFCB77',
  info: '#A8DADC',
  success: '#88C9BF',
  warning: '#FFD166',
  error: '#E63946',
  border: '#BDBDBD',
  disabled: '#E0E0E0',
};

const darkTheme = {
  background: '#0B0A0F',
  cardBackground: '#1C1B23',
  textPrimary: '#F6F1EB',
  textSecondary: '#B6B1A9',
  priorityHigh: '#F25F5C',
  priorityMedium: '#FFA552',
  priorityLow: '#66C7B4',
  priorityDefault: '#6C6B6E',
  primary: '#FFE066',
  secondary: '#247BA0',
  highlight: '#70C1B3',
  info: '#00B2CA',
  success: '#5DE2A3',
  warning: '#F4A261',
  error: '#F25F5C',
  border: '#3A3A3C',
  disabled: '#5E5E60',
};

const Colors = themePreference === 'dark' ? darkTheme : lightTheme;

export default Colors;
