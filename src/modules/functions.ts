
export interface SetColorProps{
    ledId: number;
        setLedArray: Function;
    hueId: number;
    newHue: number;
}

export function setColor({ ledId, setLedArray, hueId, newHue }: SetColorProps) {
      setLedArray((prev) =>
          prev.map((led, j) =>
            {if (j !== ledId) return led;
              console.log('not same')
              console.log(newHue)
              console.log(ledId, hueId)
                  const updatedHue = led.hue.map((hue, k) => (k === hueId ? newHue : hue));
                  console.log(updatedHue)
                  // Option A: clone via Object.assign onto a new/existing instance
                  return Object.assign(Object.create(Object.getPrototypeOf(led)), led, {
                    hue: updatedHue,
                  });
            } )

      )
};
export interface addColorProps{
    setSequence: Function;
    targetId: number;
}

export const addColor = ({ targetId, setSequence }: addColorProps) => {
    console.log("outer loop")
    setSequence((prev) =>
        prev.map((led, j) => {
          console.log("loop")
                if (j !== targetId) {
                  console.log("same")
                    return (led)
                }
                else {

                    console.log("newLed")
                    // Option A: clone via Object.assign onto a new/existing instance
                    return Object.assign(Object.create(Object.getPrototypeOf(led)), led, {
                        hue: [...led.hue, 0],
                    })
                };
            }
         )

    )
};
