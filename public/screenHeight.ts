import { useEffect, useState } from "react";

export function useScreenHeight(): number {
    const [height, setHeight] = useState<number>(0);

    useEffect(() => {
        const handleResize = () => setHeight(window.innerHeight);

        handleResize(); // Set initial height on mount
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return height;
}
