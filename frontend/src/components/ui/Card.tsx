import React from 'react';

interface CardProps {
  variant?: 'default' | 'hover' | 'elevated';
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export function Card({ variant = 'default', className = '', children, onClick }: CardProps) {
  const variants = {
    default: 'bg-white border border-gray-100 rounded-2xl',
    hover: 'bg-white border border-gray-100 rounded-2xl hover:shadow-lg hover:shadow-gray-200/60 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer',
    elevated: 'bg-white rounded-2xl shadow-lg shadow-gray-200/60',
  };

  return (
    <div
      className={`${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

export default Card;
