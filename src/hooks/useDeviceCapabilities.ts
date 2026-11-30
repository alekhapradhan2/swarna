"use client";

import { useEffect, useState } from "react";

export interface DeviceCapabilities {
  isMobile: boolean;
  isTouch: boolean;
  isLowPower: boolean;
  hasFinePointer: boolean;
  ready: boolean;
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [capabilities, setCapabilities] = useState<DeviceCapabilities>({
    isMobile: false,
    isTouch: false,
    isLowPower: false,
    hasFinePointer: true,
    ready: false,
  });

  useEffect(() => {
    const update = () => {
      const width = window.innerWidth;
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const fine = window.matchMedia("(pointer: fine)").matches;
      const touchPoints = navigator.maxTouchPoints > 0;
      const cores = navigator.hardwareConcurrency || 4;

      const isMobile = width < 768;
      const isTouch = coarse || (touchPoints && !fine);
      const isLowPower = isMobile || cores <= 2;

      setCapabilities({
        isMobile,
        isTouch,
        isLowPower,
        hasFinePointer: fine && !isMobile,
        ready: true,
      });
    };

    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  return capabilities;
}
