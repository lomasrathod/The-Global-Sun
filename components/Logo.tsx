
import React from 'react';

interface LogoProps {
  variant?: 'horizontal' | 'stacked';
  className?: string;
  light?: boolean;
}

const Logo: React.FC<LogoProps> = ({ variant = 'horizontal', className = '', light = true }) => {
  const color = light ? 'white' : 'black';
  const starColor = '#FF0000'; // The specific red from the logo

  if (variant === 'stacked') {
    return (
      <svg viewBox="0 0 400 400" className={className} xmlns="http://www.w3.org/2000/svg">
        <text x="50%" y="100" textAnchor="middle" fill={color} fontFamily="Inter, sans-serif" fontWeight="700" fontSize="100" letterSpacing="0.2em">THE</text>
        <text x="50%" y="220" textAnchor="middle" fill={color} fontFamily="Inter, sans-serif" fontWeight="700" fontSize="110" letterSpacing="0.05em">GLOBAL</text>
        <g transform="translate(100, 270)">
          {/* Stylized S */}
          <text x="0" y="80" fill={color} fontFamily="'Playfair Display', serif" fontWeight="400" fontSize="140">S</text>
          {/* Red Star */}
          <path d="M45,45 L50,15 L55,45 L85,50 L55,55 L50,85 L45,55 L15,50 Z" fill={starColor} transform="translate(-10, -5)" />
          <text x="85" y="80" fill={color} fontFamily="Inter, sans-serif" fontWeight="700" fontSize="120">UN</text>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1000 250" className={className} xmlns="http://www.w3.org/2000/svg">
      <text x="500" y="60" textAnchor="middle" fill={color} fontFamily="Inter, sans-serif" fontWeight="700" fontSize="45" letterSpacing="0.4em">THE</text>
      <g transform="translate(100, 110)">
        <text x="0" y="80" fill={color} fontFamily="Inter, sans-serif" fontWeight="700" fontSize="110" letterSpacing="0.02em">GLOBAL</text>
        <g transform="translate(540, 0)">
           <text x="0" y="80" fill={color} fontFamily="'Playfair Display', serif" fontWeight="400" fontSize="130">S</text>
           <path d="M40,40 L45,10 L50,40 L80,45 L50,50 L45,80 L40,50 L10,45 Z" fill={starColor} transform="translate(-10, -3)" />
           <text x="85" y="80" fill={color} fontFamily="Inter, sans-serif" fontWeight="700" fontSize="110">UN</text>
        </g>
      </g>
    </svg>
  );
};

export default Logo;
