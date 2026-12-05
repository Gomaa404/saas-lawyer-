"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

function Switch({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default"
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full border border-line transition-all outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-2 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-[20px] data-[size=default]:w-[36px] data-[size=sm]:h-[16px] data-[size=sm]:w-[28px] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-transparent data-checked:bg-identity-accent data-unchecked:bg-j2-neutral data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block rounded-full bg-surface shadow-xs ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 ltr:group-data-[size=default]/switch:data-checked:translate-x-[16px] rtl:group-data-[size=default]/switch:data-checked:-translate-x-[16px] ltr:group-data-[size=sm]/switch:data-checked:translate-x-[12px] rtl:group-data-[size=sm]/switch:data-checked:-translate-x-[12px] group-data-[size=default]/switch:data-unchecked:translate-x-[1px] rtl:group-data-[size=default]/switch:data-unchecked:-translate-x-[1px] group-data-[size=sm]/switch:data-unchecked:translate-x-[1px] rtl:group-data-[size=sm]/switch:data-unchecked:-translate-x-[1px]"
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
