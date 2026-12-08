"use client"
import { useCartStore } from "@/hooks/useCartStore"
import { ShoppingCart, Minus, Plus } from "lucide-react"
import { useState } from "react"
import Image from "next/image"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer"
import { Button } from "./ui/button"

export function ShoppingCartSection() {
  const items = useCartStore((s) => s.items)
  const count = useCartStore((s) => s.totalCount())
  const totalPrice = useCartStore((s) => s.totalPrice())
  const updateQuantity = useCartStore((s) => s.updateQuantity)

  const [shoppingCartOpen, setShoppingCartOpen] = useState(false)

  return (
    <>
      <div className="fixed right-5 bottom-5">
        <button
          className="relative rounded-full bg-card p-3"
          onClick={() => setShoppingCartOpen(true)}
        >
          <ShoppingCart size={30} />
          {count > 0 && (
            <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
              {count.toLocaleString("fa-IR")}
            </span>
          )}
        </button>
      </div>

      <Drawer
        direction="right"
        open={shoppingCartOpen}
        onOpenChange={setShoppingCartOpen}
      >
        <DrawerContent className="h-full w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>سبد خرید</DrawerTitle>
            <DrawerDescription>
              {count > 0
                ? `${count.toLocaleString("fa-ir")} کالا`
                : "سبد خرید شما خالی است"}
            </DrawerDescription>
          </DrawerHeader>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {items.map((item) => (
              <div
                key={item.product.name}
                className="flex items-center gap-3 rounded-lg border p-2"
              >
                <Image
                  src={item.product.image || "/ella.png"}
                  alt={item.product.name}
                  width={50}
                  height={50}
                  className="rounded-md bg-muted object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm font-bold">{item.product.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {Number(item.product.price).toLocaleString("fa-IR")} تومان
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      updateQuantity(item.product.name, item.quantity - 1)
                    }
                  >
                    <Minus className="size-3" />
                  </Button>
                  <span className="min-w-4 text-center text-sm">
                    {item.quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      updateQuantity(item.product.name, item.quantity + 1)
                    }
                  >
                    <Plus className="size-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <DrawerFooter>
            {count > 0 && (
              <div className="mb-2 flex items-center justify-between font-bold">
                <span>جمع کل</span>
                <span>{totalPrice.toLocaleString("fa-IR")} تومان</span>
              </div>
            )}
            <DrawerClose asChild>
              <Button variant="outline">بستن</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  )
}
