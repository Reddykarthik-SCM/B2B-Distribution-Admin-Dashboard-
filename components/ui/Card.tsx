import React, { ReactNode } from 'react';

interface CardProps {
  title?: string;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  value?: string | number;
  description?: string;
  titleClassName?: string;
}

const Card: React.FC<CardProps> = ({ title, children, className = '', icon, value, description, titleClassName='' }) => {
  if (icon) {
    return (
        <div className={`bg-white p-6 rounded-xl shadow-md flex items-center space-x-4 ${className}`}>
            <div className="flex-shrink-0">
                {icon}
            </div>
            <div>
                <p className="text-gray-500 text-sm">{title}</p>
                <p className="text-2xl font-bold text-dark">{value}</p>
                {description && <p className="text-xs text-green-500">{description}</p>}
            </div>
        </div>
    )
  }
  
  return (
    <div className={`bg-white p-6 rounded-xl shadow-md ${className}`}>
      {title && <h3 className={`text-xl font-semibold text-dark mb-4 ${titleClassName}`}>{title}</h3>}
      {children}
    </div>
  );
};

export default Card;
