import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-none border border-transparent bg-clip-padding text-sm font-normal whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-2",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        outline: "border-border bg-background",
        secondary: "bg-secondary text-secondary-foreground",
        ghost: "bg-transparent",
        destructive: "bg-destructive/10 text-destructive",
        link: "text-primary underline-offset-4",
      },
      size: {
        default: "h-auto gap-1 px-2 py-1",
        xs: "h-auto gap-1 px-1 py-1 text-xs",
        sm: "h-auto gap-1 px-2 py-1",
        lg: "h-auto gap-1 px-2 py-1 text-base",
        icon: "size-4",
        "icon-xs": "size-4",
        "icon-sm": "size-4",
        "icon-lg": "size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
