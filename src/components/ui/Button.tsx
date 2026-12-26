import type { AnchorHTMLAttributes } from "react";

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "solid" | "outline";
  size?: "md" | "sm";
}

const variants = {
  solid: "border-accent bg-accent text-on-accent",
  outline: "border-line bg-surface text-ink",
};
const sizes = { md: "min-h-[46px] px-6", sm: "min-h-[40px] px-4 text-sm" };

/** A link that looks like a button. */
export default function Button({ variant = "solid", size = "md", className = "", ...rest }: Props) {
  return (
    <a
      className={`inline-flex items-center whitespace-nowrap rounded-lg border font-body font-semibold transition-transform duration-200 hover:-translate-y-0.5 ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    />
  );
}
