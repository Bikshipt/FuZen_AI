import { useState, useEffect } from "react";

type ScrollState = {
  scrollY: number;
  isScrolled: boolean;
};

export function useScroll(threshold = 50): ScrollState {
  const [scrollState, setScrollState] = useState<ScrollState>({
    scrollY: 0,
    isScrolled: false,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrollState({
        scrollY: window.scrollY,
        isScrolled: window.scrollY > threshold,
      });
    };

    window.addEventListener("scroll", handleScroll);
    
    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [threshold]);

  return scrollState;
}
