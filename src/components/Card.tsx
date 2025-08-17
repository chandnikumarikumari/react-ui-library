import React from "react";

interface CardProps {
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, children, footer }) => {
  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md transition hover:shadow-2xl">
      {title && <h2 className="text-lg font-semibold mb-3 text-gray-800">{title}</h2>}
      <div className="text-gray-600 leading-relaxed">{children}</div>
      {footer && <div className="mt-4 pt-3 border-t border-gray-200">{footer}</div>}
    </div>
  );
};

export default Card;
