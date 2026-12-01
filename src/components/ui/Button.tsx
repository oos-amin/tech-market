import type { ComponentProps } from "react";

type ColorTypes = "primary" | "secondary" | "danger" | "success" | "warning";

type ButtonProp = ComponentProps<"button"> & {
  variant?: ColorTypes;
};

function Button({ children, variant, className, style, ...rest }: ButtonProp) {
  return (
    <button
      className={`py-3 px-6 rounded-xl text-sm font-vazirMedium cursor-pointer transition-all duration-150 text-white ${checkColor(variant)} ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </button>
  );
}

function checkColor(color?: ColorTypes) {
  if (color === "primary") return "bg-blue-700 hover:bg-blue-800 active:bg-blue-900";
  if (color === "secondary") return "bg-gray-500 hover:bg-gray-600 active:bg-gray-700";
  if (color === "danger") return "bg-red-500 hover:bg-red-600 active:bg-red-700";
  if (color === "success") return "bg-green-600 hover:bg-green-700 active:bg-green-800";
  if (color === "warning") return "bg-amber-600 hover:bg-amber-700 active:bg-amber-800";
}

export default Button;
