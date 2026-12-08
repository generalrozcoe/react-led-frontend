import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import { useState, useEffect } from "react"
import Col from "react-bootstrap/Col";
import LedDisplay from "./modules/LightGrid";
import { getLeds } from "./functions"
import { type Led, type LedListProps } from "./led";
import Editor from './editor'

function App() {
    const intervalMs = 100;
    const [leds, setLeds] = useState<Led[]>([]);
    const [currentLed, setCurrentLed] = useState<number | null>(null);


  useEffect(() => {
      let active = true;

      const refresh = async () => {
          const next = await getLeds();

          if (active && next !== null) {
              setLeds(next); // ✅ TypeScript now knows `next` is not null

          }
      };
      refresh();
      const id = window.setInterval(refresh, intervalMs);

      return () => {
          active = false;
          window.clearInterval(id);
      };
  }, [intervalMs]);


    return (
        <Container fluid>
            <Row style={{ display: "flex", minHeight: "100vh" }}>
                <Col
                    xs={6}
                    s
                    m
                    l
                    xl={3}
                    justify-content-evenly
                    style={{ backgroundColor: "Green" }}
                >
                  <LedDisplay leds = {leds} currentLed = {currentLed} setCurrentLed={setCurrentLed}/>
                </Col>
                <Col
                    xs={6}
                    s
                    m
                    l
                    xl={9}
                    style={{ backgroundColor: "Grey" }}
                >
                    <Editor/>
                </Col>
            </Row>
        </Container>
    );
}

export default App;
