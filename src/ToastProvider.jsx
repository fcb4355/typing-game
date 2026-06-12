import { HeroUIProvider } from '@heroui/react'
import { ToastProvider } from "@heroui/toast";

function Toast({ children }) {
   return (
      <HeroUIProvider>
         <ToastProvider placement='top-center' />
         {children}
      </HeroUIProvider>
   )
}

export default Toast