import type { LucideIcon, LucideProps } from 'lucide-react';

interface IconProps extends LucideProps {
  icon: LucideIcon;
  size?: number;
}

export const Icon: React.FC<IconProps> = ({ 
  icon: IconComponent, 
  size = 24, 
  className = "",
  ...props 
}) => {
  return (
    <IconComponent 
      size={size} 
      className={`text-current ${className}`}
      {...props}
    />
  );
};
