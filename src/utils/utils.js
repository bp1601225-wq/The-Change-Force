export const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, amount: 0.2 },
  transition: {
    duration: 0.7,
    delay,
    ease: [0.22, 1, 0.36, 1]
  },
});
