import type { ComponentProps } from "react";

type Props = ComponentProps<"button"> & { variant?: "primary" | "outline" | "icon" };

export function Button({ variant = "primary", type = "button", className = "", ...props }: Props) {
  return <button type={type} className={`button button-${variant} ${className}`} {...props} />;
}
