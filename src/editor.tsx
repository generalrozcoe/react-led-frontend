import Tab from "react-bootstrap/Tab";
import { Led } from "./led"
import Tabs from "react-bootstrap/Tabs";
import Col from "react-bootstrap/Col";
import Nav from "react-bootstrap/Nav";
import Row from "react-bootstrap/Row";
import { useState, useEffect } from "react";
import { HueSlider, type ChildProps } from "./modules/ColorPicker";
import {LedHandler} from "./modules/LedHandler"
import { setColor, addColor } from "./modules/functions";
import { AddColor } from './modules/AddColor'

export default function Editor() {
    return (
        <>
            <Tabs
                defaultActiveKey="sequencer"
                id="uncontrolled-tab-example"
                className="mb-3"
            >
                <Tab eventKey="presetSequence" title="Presets">
                    Tab content for Profile
                </Tab>
                <Tab eventKey="sequencer" title="Sequencer">
                    <Sequencer />
                </Tab>

                <Tab eventKey="contact" title="Contact" disabled>
                    Tab content for Contact
                </Tab>
            </Tabs>
        </>
    );
}

function Sequencer() {
    const [sequence, setSequence] = useState<Led[]>([
        new Led,
    ]);
    function newLed() {
        setSequence((prevItems) => [
            ...prevItems,
            new Led,
        ]);
    }

 /*    const setColor = (targetId: number, newHue: number, hueId: number) => {
        setSequence((prev) =>
            prev.map((led, j) =>
              {if (j !== targetId) return led;

                    const updatedHue = led.hue.map((hue, k) => (k === hueId ? newHue : hue));

                    // Option A: clone via Object.assign onto a new/existing instance
                    return Object.assign(Object.create(Object.getPrototypeOf(led)), led, {
                      hue: updatedHue,
                    });
              } )

        )
        };*/


        return (
            <Tab.Container id="left-tabs-example" defaultActiveKey="first">
                <Row>
                    <Col sm={3}>
                        <Nav variant="pills" className="flex-column">
                            {sequence.map((item, i) => {
                                return (
                                    <Nav.Item>
                                        <Nav.Link eventKey={i}>
                                            <LedHandler led={item} />
                                            Led {i + 1}{" "}
                                        </Nav.Link>
                                    </Nav.Item>
                                );
                            })}
                            <Nav.Item>
                                <Nav.Link eventKey="new" onClick={newLed}>
                                    New Led
                                </Nav.Link>
                            </Nav.Item>
                        </Nav>
                    </Col>
                    <Col sm={9}>
                        <Tab.Content>
                            {sequence.map((item, i) => {
                                return (
                                    <Tab.Pane eventKey={i}>
                                        {item.hue.map((hue, j) => {
                                            return (
                                                <HueSlider
                                                    key={j}
                                                    ledId={i}
                                                    hueId={j}
                                                    currentHue={hue}
                                                    setLedArray={setSequence}
                                                    onUpdate={setColor}
                                                />)
                                        })}
                                        <AddColor
                                            targetId={i}
                                            setSequence={setSequence}
                                            onClick={ addColor  } />

                                    </Tab.Pane>
                                );
                            })}
                        </Tab.Content>
                    </Col>
                </Row>
            </Tab.Container>
        );
    }
