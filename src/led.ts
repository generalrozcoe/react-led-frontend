
export class Led {
    hue: number[];
    currentHue: number;
    saturation: number;
    luminance: { current: number, min: number, max: number };
    fade: { on: boolean, ramp: boolean };
    constructor() {
        this.hue = [0];
        this.currentHue = 0;
        this.saturation = 255;
        this.luminance = {current: 50,min: 0,max: 50};
        this.fade = { on: true, ramp: false }
    }
}
  export const ledArray: Led[] = [];

 export interface LedListProps {
     leds: Led[];
     currentLed: number | null;
     setCurrentLed: React.Dispatch<React.SetStateAction<number | null>>;

 }
