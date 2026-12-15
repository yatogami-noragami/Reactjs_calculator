import { useState } from 'react';
import Numinputs from './numinputs';
import Calculate from './calculatebtn';
import Result from './result';
import Deletebtn from './deletebtn';
import type { CalculationResult, Operator } from '../types';

const Container = (): JSX.Element => {
  const [firstin, setfirstin] = useState<string>('');
  const [secondin, setsecondin] = useState<string>('');
  const [opin, setopin] = useState<Operator>('');
  const [res, setres] = useState<CalculationResult>('');

  return (
    <div className="row">
      <div className=" col-lg-4 offset-lg-4 col-md-8 offset-md-2 border border-3 border-dark rounded mt-md-3 mt-0 px-5 py-3">
        <form>
          <Numinputs
            firstin={firstin}
            setfirstin={setfirstin}
            secondin={secondin}
            setsecondin={setsecondin}
            opin={opin}
            setopin={setopin}
          />
          <Calculate
            firstin={firstin}
            secondin={secondin}
            opin={opin}
            res={res}
            setres={setres}
          />
        </form>

        <Result res={res} />

        <Deletebtn
          setfirstin={setfirstin}
          setsecondin={setsecondin}
          setopin={setopin}
          setres={setres}
        />
      </div>
    </div>
  );
};

export default Container;
