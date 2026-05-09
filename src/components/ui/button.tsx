import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all duration-500 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:opacity-90 active:scale-[0.97] rounded-full px-6 py-2.5",
        destructive:
          "bg-destructive text-destructive-foreground hover:opacity-90 active:scale-[0.97] rounded-full px-6 py-2.5",
        outline:
          "bg-transparent hover:bg-black/5 dark:hover:bg-white/5 active:scale-[0.97] rounded-full px-6 py-2.5",
        secondary:
          "bg-secondary text-secondary-foreground hover:opacity-80 active:scale-[0.97] rounded-full px-6 py-2.5",
        ghost:
          "bg-transparent hover:bg-black/5 dark:hover:bg-white/5 active:scale-[0.97] rounded-full px-4 py-2",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-6 py-2.5",
        sm: "h-9 rounded-full px-4",
        lg: "h-12 rounded-full px-8 text-base",
        icon: "h-10 w-10 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
