import type { ChangeEvent, Dispatch, SetStateAction } from 'react';
import Operators from './operators';
import type { Operator } from '../types';

interface NuminputsProps {
  firstin: string;
  setfirstin: Dispatch<SetStateAction<string>>;
  secondin: string;
  setsecondin: Dispatch<SetStateAction<string>>;
  opin: Operator;
  setopin: Dispatch<SetStateAction<Operator>>;
}

const Numinputs = ({
  firstin,
  setfirstin,
  secondin,
  setsecondin,
  opin,
  setopin,
}: NuminputsProps): JSX.Element => {
  const firstChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setfirstin(event.target.value);
  };

  const secondChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setsecondin(event.target.value);
  };

  return (
    <>
      <div className="row mb-4">
        <h5 className=" text-decoration-underline">Enter first number</h5>
        <input
          value={firstin}
          onChange={firstChange}
          type="number"
          placeholder="first number"
          className=" form-control fw-bold"
        />
      </div>

      <div className="row mb-4">
        <h5 className=" text-decoration-underline">Enter second number</h5>
        <input
          value={secondin}
          onChange={secondChange}
          type="number"
          placeholder="second number"
          className=" form-control fw-bold"
        />
      </div>

      <Operators opin={opin} setopin={setopin} />
    </>
  );
};

export default Numinputs;
