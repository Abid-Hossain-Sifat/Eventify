import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-xl border border-transparent bg-clip-padding text-sm font-semibold whitespace-nowrap transition-all duration-200 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#6C3CE9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F7] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'bg-[#6C3CE9] text-white shadow-[0_2px_10px_rgba(108,60,233,0.24)] hover:bg-[#5B2ED4] hover:shadow-[0_6px_18px_rgba(108,60,233,0.3)]',
        outline:
          'border-[#E8E5DF] bg-white text-[#14121F] hover:bg-[#F3F1EC] hover:border-[#D4CFC6]',
        secondary:
          'bg-[#F3F1EC] text-[#14121F] hover:bg-[#EAE6DE]',
        ghost:
          'text-[#5C596E] hover:bg-[#F3F1EC] hover:text-[#14121F]',
        destructive:
          'bg-red-50 text-red-700 border-red-200 hover:bg-red-100 focus-visible:ring-red-500',
        link: 'text-[#6C3CE9] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 gap-2 px-4',
        xs: "h-7 gap-1 rounded-lg px-2.5 text-xs [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-lg px-3 text-xs [&_svg:not([class*='size-'])]:size-3.5",
        lg: 'h-11 gap-2 px-5 text-sm',
        icon: 'size-10',
        'icon-sm': 'size-8 rounded-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

function Button({
  className,
  variant = 'default',
  size = 'default',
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
