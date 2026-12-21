import { motion } from 'framer-motion';
import { EASE_OUT } from '../motion';

// Fades content up once as it enters the viewport. Using margin 0 and amount "some" ensures
// tall elements on compact viewports never get stuck at opacity 0.
const Reveal = ({ delay = 0, className, children, immediate = false }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 20 }}
    {...(immediate
      ? { animate: { opacity: 1, y: 0 } }
      : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 'some' } })}
    transition={{ duration: 0.55, delay, ease: EASE_OUT }}
  >
    {children}
  </motion.div>
);

export default Reveal;
