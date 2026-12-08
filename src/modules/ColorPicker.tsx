import {useState} from "react"
import {type SetColorProps} from "./functions"

export type ChildProps = {
    currentHue: number;
    ledId: number;
    hueId: number;
    onUpdate: ({ ledId, setLedArray, hueId, newHue }: SetColorProps) => void;
    setLedArray: Function;
};




export function HueSlider({ currentHue,ledId, onUpdate, hueId, setLedArray }: ChildProps) {
  const [internalHue, setInternalHue] = useState(180);
  const hue = currentHue ?? internalHue;

  const handleChange = (nextHue: number) => {
    if (currentHue === undefined) {
      setInternalHue(nextHue);
    }
      const newHue = nextHue;
      console.log(newHue, hue)
      onUpdate({ ledId, newHue, hueId, setLedArray });
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <input
        type="range"
        min={0}
        max={360}
        value={hue}
        aria-label="Hue"
        onChange={(e) => handleChange(Number(e.target.value))}
        style={{
          width: "220px",
          height: "14px",
          borderRadius: "999px",
          cursor: "pointer",
          background:
            "linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)",
        }}
      />
      <span
        style={{
          width: "24px",
          height: "24px",
          borderRadius: "6px",
          backgroundColor: `hsl(${hue}, 100%, 50%)`,
          border: "1px solid #ccc",
        }}
      />
      <span>{hue}°</span>
    </div>
  );
}
