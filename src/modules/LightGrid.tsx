import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import { Nav } from "react-bootstrap";
import Row from "react-bootstrap/Row";

import { LedBulbRight, LedBulbLeft } from "../ledBulb";
import ListGroup from "react-bootstrap/ListGroup";

import Col from "react-bootstrap/Col";
import { type Led, type LedListProps } from "../led";

export default function LedDisplay({
    leds,
    currentLed,
    setCurrentLed,
}: LedListProps) {
    if (leds) {
        return (
            <Row style={{ paddingRight: "0", paddingLeft: "0" }}>
                <Col xs={6}>
                    <div className="vh-100 d-flex flex-column">
                        {leds.map((led, i) => {
                            if (i % 2 === 0) {
                                const color = `hsl(${led.hue} ${led.saturation}% ${led.luminance}%)`;
                                return (
                                    <div
                                        className="flex-fill d-flex align-items-center overflow-hidden py-2"
                                        style={{
                                            minWidth: "10px",
                                            minHeight: `10px`,
                                            top: `-8px`,
                                            left: `-75px`,
                                            zIndex: `1`,
                                        }}
                                        key={i}

                                        onClick={() => {
                                            setCurrentLed(i);
                                            console.log(i + " selected");
                                        }}
                                    >
                                        <LedBulbLeft
                                            color={color}
                                        ></LedBulbLeft>
                                    </div>
                                );
                            }
                        })}
                    </div>
                </Col>
                <Col xs={6}>
                    <div
                        className="vh-100 d-flex flex-column"
                        style={{ zIndex: `5` }}
                    >
                        {leds.map((led, i) => {
                            if (i % 2 === 1) {
                                const color = `hsl(${led.hue} ${led.saturation}% ${led.luminance}%)`;
                                return (
                                    <div
                                        className="flex-fill d-flex align-items-center  overflow-hidden py-2"
                                        style={{
                                            position: `relative`,
                                            top: `3px`,
                                            left: `-75px`,
                                            zIndex: `5`,
                                            minWidth: "10px",
                                            minHeight: `10px`,
                                        }}
                                        key={i}
                                        onClick={() => {
                                            setCurrentLed(i);
                                            console.log(i + " selected");
                                        }}
                                    >
                                        <LedBulbRight
                                            color={color}
                                        ></LedBulbRight>
                                    </div>
                                );
                            }
                        })}
                    </div>
                </Col>
            </Row>
        );
    } else {
        return <></>;
    }
}

/*
export default function LightGrid({ ledArray }) {
  const [leds, setLeds] = useState<Led[]>([]);

  return (
    <Table striped bordered hover>
      <tbody>
        <tr>
          {ledArray.map((currentValue, index) =>
            (
            <td key={index} style={{ backgroundColor: `hsl(${currentValue.hue} ${currentValue.saturation}% ${currentValue.luminance}%)` }} >
              <div style={{width: "10px", height: "10px", backgroundColor: `hsl(${currentValue.hue} ${currentValue.saturation}% ${currentValue.luminance}%)`}}> </div>
            </td>
          ))}

        </tr>

      </tbody>
    </Table>
  );
}
*/
