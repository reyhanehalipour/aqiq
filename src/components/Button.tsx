import React from "react";

interface ButtonProps {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
  className?: string; // برای استایل سفارشی
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  icon,
  className = "",
  disabled = false,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center gap-2 px-4 py-2 rounded bg-[#F5E6C8] text-white hover:bg-gray-400 disabled:opacity-50 ${className}`}
    >
      {icon && <span>{icon}</span>}
      {label}
    </button>
  );
};

export default Button;
