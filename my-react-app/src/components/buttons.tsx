import { useState } from 'react';

interface ButtonProps {
    count?: number;
    handleClick?: () => void;
}

export const Button = (props: ButtonProps) => {
    const {count: controlledCount, handleClick: controlledHandleClick} = props;
    const [internalCount, setInternalCount] = useState(0);

    const count = controlledCount ?? internalCount;
    const handleClick = controlledHandleClick ?? (() => setInternalCount((prevCount) => prevCount + 1));

  return (
      <button className ="btn" onClick={handleClick}>
        Click here and it shows count as {count}
      </button>)
}