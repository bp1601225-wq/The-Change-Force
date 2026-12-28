import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { Outlet, useLocation } from "react-router"

export function PageTransition() {
  const location = useLocation()
  const shouldReduceMotion = useReducedMotion()

  return (
    <AnimatePresence initial={false} mode="wait">
      <motion.div
        key={location.pathname}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.28,

          ease: "easeOut",
        }}
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  )
}
