import React from "react";

type AlertType = "success" | "error" | "warning";

interface AlertProps {
  type?: AlertType;
  message: string;
}

const styles: Record<AlertType, string> = {
  success: "bg-green-50 border-green-500 text-green-800",
  error: "bg-red-50 border-red-500 text-red-800",
  warning: "bg-yellow-50 border-yellow-500 text-yellow-900",
};

const Alert: React.FC<AlertProps> = ({ type = "success", message }) => {
  return (
    <div
      className={`p-4 rounded-lg border-l-6 shadow-sm ${styles[type]} animate-slideUp`}
    >
      <span className="font-medium capitalize">{type}: </span>
      {message}
    </div>
  );
};

export default Alert;
