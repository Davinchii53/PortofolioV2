import { motion } from 'framer-motion';
import { EASE_OUT } from '../motion';

// Fades content up once as it enters the viewport. Using amount "some" ensures
// tall elements on compact mobile viewports always reveal cleanly and never stall at opacity 0.
const Reveal = ({ delay = 0, className, children, immediate = false }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 28 }}
    {...(immediate
      ? { animate: { opacity: 1, y: 0 } }
      : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 'some' } })}
    transition={{ duration: 0.65, delay, ease: EASE_OUT }}
  >
    {children}
  </motion.div>
);

export default Reveal;
