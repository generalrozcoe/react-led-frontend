import { Led } from "../../src/led"
import { useState, useEffect } from "react"
import { LedBulbRight } from "../ledBulb";
import React from "react";
interface LedItemProps{
led:Led
  }

export function LedHandler({ led }: LedItemProps) {
  const intervalMs = 100;

    const [currentColor, setColor] = useState<number>(0);
    const [currentLuminance, setLuminance] = useState<number>(0);
    useEffect(() => {


        const timer = setInterval(() => {

        setColor((prev) => (prev + 1) % led.hue.length);
      }, 500); // Advances every 1 second

      return () => clearInterval(timer);
    }, [led]);

    const color = `hsl(${led.hue[currentColor]} ${led.saturation} ${led.luminance.current})`;
    return(
      <LedBulbRight color={color} />)


  }
