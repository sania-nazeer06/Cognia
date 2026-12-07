import React from 'react';

interface MaterialIconProps {
  name: string;
  className?: string;
  size?: number | string;
}

export const MaterialIcon: React.FC<MaterialIconProps> = ({ name, className = '', size }) => {
  const style = size ? { fontSize: typeof size === 'number' ? `${size}px` : size } : undefined;
  return (
    <span className={`material-symbols-outlined select-none ${className}`} style={style} aria-hidden="true">
      {name}
    </span>
  );
};

