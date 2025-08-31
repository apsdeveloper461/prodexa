import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";

function Input({
  className,
  type,
  icon: Icon,
  iconPosition = "right",
  ...props
}: React.ComponentProps<"input"> & {
  icon?: React.ComponentType<{ size?: number }>;
  iconPosition?: "left" | "right";
}) {
  const [showPassword, setShowPassword] = React.useState(false);
  const isPassword = type === "password";

  // Icon rendering logic
  const renderIcon = () => {
    if (isPassword) {
      return (
        <button
          type="button"
          tabIndex={-1}
          className={`absolute ${
            iconPosition === "right" ? "right-2" : "left-2"
          } top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground focus:outline-none`}
          onClick={() => setShowPassword((v) => !v)}
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      );
    }
    if (Icon) {
      return (
        <span
          className={`absolute ${
            iconPosition === "right" ? "right-2" : "left-2"
          } top-1/2 -translate-y-1/2 flex items-center text-muted-foreground`}
        >
          <Icon size={18} />
        </span>
      );
    }
    return null;
  };

  // Padding for input if icon present
  const inputPadding =
    Icon || isPassword ? (iconPosition === "right" ? "pr-10" : "pl-10") : "";

  return (
    <div className="relative w-full">
      {iconPosition === "left" && renderIcon()}
      <input
        type={isPassword && showPassword ? "text" : type}
        data-slot="input"
        className={cn(
          "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
          inputPadding,
          className
        )}
        {...props}
      />
      {iconPosition === "right" && renderIcon()}
    </div>
  );
}

export { Input };
