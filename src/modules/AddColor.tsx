import { Button } from 'react-bootstrap'
import {addColor, type addColorProps} from './functions'

interface ButtonProps {
    targetId: number;
    setSequence: Function;
    onClick: ({ targetId, setSequence } : addColorProps) => void;
};
export function AddColor({ targetId, onClick, setSequence }: ButtonProps) {
    return <Button onClick={(e) => {

        e.stopPropagation(); onClick({targetId, setSequence})
 }}> Add Color</Button>
  }
