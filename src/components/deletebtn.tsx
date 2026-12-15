import type { Dispatch, SetStateAction } from 'react';
import type { CalculationResult, Operator } from '../types';

interface DeletebtnProps {
  setfirstin: Dispatch<SetStateAction<string>>;
  setsecondin: Dispatch<SetStateAction<string>>;
  setopin: Dispatch<SetStateAction<Operator>>;
  setres: Dispatch<SetStateAction<CalculationResult>>;
}

const Deletebtn = ({
  setfirstin,
  setsecondin,
  setopin,
  setres,
}: DeletebtnProps): JSX.Element => {
  const clear = (): void => {
    setfirstin('');
    setsecondin('');
    setopin('');
    setres('');
  };

  return (
    <>
      <button
        className="btn btn-outline-danger mt-3 w-100 fs-5 fw-bold"
        onClick={clear}
      >
        clear
      </button>
    </>
  );
};

export default Deletebtn;
