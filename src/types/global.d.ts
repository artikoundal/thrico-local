import 'react';

declare global {
  const lucide: {
    createIcons?: () => void;
  };

  interface Window {
    lucide?: {
      createIcons?: () => void;
    };
    Hls?: any;
    Calendly?: {
      initInlineWidget?: (options: { url: string; parentElement: HTMLElement }) => void;
    };
    grecaptcha?: {
      render?: (container: HTMLElement, params: { sitekey: string }) => number;
      reset?: (widgetId: number) => void;
      getResponse?: (widgetId: number) => string;
    };
    onThricoRecaptchaLoad?: () => void;
    initThriveModules?: () => void;
    cleanupThriveModules?: () => void;
    thriveApp?: any;
    gsap?: any;
    Flip?: any;
    ScrollTrigger?: any;
    Swiper?: any;
    lottie?: any;
  }
}

declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
  interface HTMLAttributes<T> {
    xmlns?: string;
    'nav-link'?: string;
    'nav-section'?: string;
  }
}

export {};
