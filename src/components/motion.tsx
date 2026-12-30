'use client';

import {
  motion,
  MotionConfig,
  useReducedMotion,
  type HTMLMotionProps,
} from 'motion/react';
import {
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export const revealEase = [0.22, 1, 0.36, 1] as const;

export const revealViewport = { once: true, amount: 0.15 } as const;

const fadeHidden = { opacity: 0, y: 20 };
const fadeVisible = { opacity: 1, y: 0 };

const imageHidden = { opacity: 0, y: 12, scale: 1.03 };
const imageVisible = { opacity: 1, y: 0, scale: 1 };

const popHidden = { opacity: 0, y: 8, scale: 0.92 };
const popVisible = { opacity: 1, y: 0, scale: 1 };

const ornamentHidden = { opacity: 0, y: 8 };
const ornamentVisible = { opacity: 1, y: 0 };

const typeMap = {
  fade: { hidden: fadeHidden, visible: fadeVisible, duration: 0.9 },
  image: { hidden: imageHidden, visible: imageVisible, duration: 1.1 },
  pop: { hidden: popHidden, visible: popVisible, duration: 0.75 },
  ornament: { hidden: ornamentHidden, visible: ornamentVisible, duration: 1.05 },
} as const;

export type RevealType = keyof typeof typeMap;

type MotionTag = 'div' | 'span' | 'p' | 'h2' | 'h3' | 'li' | 'footer' | 'ol';

const motionTags = {
  div: motion.div,
  span: motion.span,
  p: motion.p,
  h2: motion.h2,
  h3: motion.h3,
  li: motion.li,
  footer: motion.footer,
  ol: motion.ol,
} as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

function useMotionReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
  }, []);
  return ready;
}

type CommonProps = {
  children?: ReactNode;
  className?: string;
  as?: MotionTag;
};

type RevealProps = CommonProps & {
  children: ReactNode;
  delay?: number;
  type?: RevealType;
  onMount?: boolean;
} & Record<string, unknown>;

export function Reveal({
  children,
  className,
  delay = 0,
  type = 'fade',
  as = 'div',
  onMount = false,
  ...rest
}: RevealProps) {
  const ready = useMotionReady();
  const preset = typeMap[type];
  const Comp = motionTags[as] as typeof motion.div;

  if (onMount) {
    return (
      <Comp
        className={className}
        initial={ready ? preset.hidden : false}
        animate={ready ? preset.visible : undefined}
        transition={{ duration: preset.duration, ease: revealEase, delay }}
        {...(rest as HTMLMotionProps<'div'>)}
      >
        {children}
      </Comp>
    );
  }

  return (
    <Comp
      className={className}
      initial={ready ? preset.hidden : false}
      whileInView={preset.visible}
      viewport={revealViewport}
      transition={{ duration: preset.duration, ease: revealEase, delay }}
      {...(rest as HTMLMotionProps<'div'>)}
    >
      {children}
    </Comp>
  );
}

type StaggerProps = CommonProps & {
  children: ReactNode;
  onMount?: boolean;
  stagger?: number;
} & Record<string, unknown>;

export function Stagger({
  children,
  className,
  as = 'div',
  onMount = false,
  stagger = 0.09,
  ...rest
}: StaggerProps) {
  const ready = useMotionReady();
  const Comp = motionTags[as] as typeof motion.div;
  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
      },
    },
  };

  if (onMount) {
    return (
      <Comp
        className={className}
        variants={variants}
        initial={ready ? 'hidden' : false}
        animate={ready ? 'visible' : undefined}
        {...(rest as HTMLMotionProps<'div'>)}
      >
        {children}
      </Comp>
    );
  }

  return (
    <Comp
      className={className}
      variants={variants}
      initial={ready ? 'hidden' : false}
      whileInView="visible"
      viewport={revealViewport}
      {...(rest as HTMLMotionProps<'div'>)}
    >
      {children}
    </Comp>
  );
}

type StaggerItemProps = CommonProps & {
  type?: RevealType;
} & Record<string, unknown>;

export function StaggerItem({
  children,
  className,
  type = 'fade',
  as = 'div',
  ...rest
}: StaggerItemProps) {
  const preset = typeMap[type];
  const Comp = motionTags[as] as typeof motion.div;

  return (
    <Comp
      className={className}
      variants={{
        hidden: preset.hidden,
        visible: {
          ...preset.visible,
          transition: { duration: preset.duration, ease: revealEase },
        },
      }}
      {...(rest as HTMLMotionProps<'div'>)}
    >
      {children}
    </Comp>
  );
}

type LeafSwayProps = {
  children: ReactNode;
  className?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
};

export function LeafSway({ children, className, ...rest }: LeafSwayProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <span className={className} {...rest}>
        {children}
      </span>
    );
  }

  return (
    <motion.span
      className={className}
      animate={{ y: -4, rotate: 1.4 }}
      transition={{
        duration: 8,
        repeat: Infinity,
        repeatType: 'mirror',
        ease: 'easeInOut',
      }}
      {...rest}
    >
      {children}
    </motion.span>
  );
}
