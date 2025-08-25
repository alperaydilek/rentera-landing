import { useTheme } from '../hooks/useTheme';
import { Icon } from './Icon';
import { Palette } from 'lucide-react';

export const ThemeSwitcher: React.FC = () => {
  const { theme, changeTheme, themes } = useTheme();

  return (
    <div className="relative group">
      <button
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white bg-opacity-10 backdrop-blur-md border border-white border-opacity-20 hover:bg-white hover:bg-opacity-20 transition-all duration-200 focus-ring"
        aria-label="Tema değiştir"
      >
        <Icon icon={Palette} size={18} />
        <span className="hidden sm:inline text-sm font-medium">
          {themes[theme].name}
        </span>
      </button>
      
      <div className="absolute right-0 top-full mt-2 w-48 bg-white bg-opacity-95 backdrop-blur-md border border-white border-opacity-20 rounded-2xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
        <div className="p-2">
          {Object.entries(themes).map(([key, config]) => (
            <button
              key={key}
              onClick={() => changeTheme(key as any)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-all duration-200 ${
                theme === key 
                  ? 'bg-primary-50 text-primary-600' 
                  : 'hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div 
                className="w-4 h-4 rounded-full border-2 border-current"
                style={{ backgroundColor: config.primary }}
              />
              <span className="text-sm font-medium">{config.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
