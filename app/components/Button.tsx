interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "outline";
}

export default function Button({ children, variant = "primary", onClick }: ButtonProps) {
  const base = "px-6 py-2 rounded font-medium transition-all";
  const variants = {
    primary: "bg-orange-500 text-white hover:bg-orange-600",
    outline: "border border-orange-500 text-orange-500 hover:bg-orange-50",
  };

  return (
    <button className={`${base} ${variants[variant]}`} onClick={onClick}>
      {children}
    </button>
  );
}
