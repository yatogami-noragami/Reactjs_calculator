import type { CalculationResult } from '../types';

interface ResultProps {
  res: CalculationResult;
}

const Result = ({ res }: ResultProps): JSX.Element => {
  return (
    <>
      <div className=" row">
        <h2 className=" text-center mt-4 text-success">{res}</h2>
      </div>
    </>
  );
};

export default Result;
