import type { Dispatch, MouseEvent, SetStateAction } from 'react';
import type { CalculationResult, Operator } from '../types';

interface CalculateProps {
  firstin: string;
  secondin: string;
  opin: Operator;
  res: CalculationResult;
  setres: Dispatch<SetStateAction<CalculationResult>>;
}

const Calculate = ({
  firstin,
  secondin,
  opin,
  setres,
}: CalculateProps): JSX.Element => {
  const calculate = (event: MouseEvent<HTMLButtonElement>): void => {
    event.preventDefault();

    switch (opin) {
      case 'PLUS':
        setres(parseInt(firstin, 10) + parseInt(secondin, 10));
        break;

      case 'MINUS':
        setres(parseInt(firstin, 10) - parseInt(secondin, 10));
        break;

      case 'MULTIPLY':
        setres(parseInt(firstin, 10) * parseInt(secondin, 10));
        break;

      case 'DIVIDE':
        setres(parseInt(firstin, 10) / parseInt(secondin, 10));
        break;

      default:
        break;
    }
  };

  return (
    <>
      <button
        type="submit"
        onClick={calculate}
        className="btn btn-success w-100"
      >
        calculate
      </button>
    </>
  );
};

export default Calculate;
