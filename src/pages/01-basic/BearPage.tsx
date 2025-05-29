import { useShallow } from "zustand/react/shallow";
import { WhiteCard } from "../../components";
import { useBearStore } from "../../store/useBearStore";

export const BearPage = () => {
  return (
    <>
      <h1>Contador de Osos</h1>
      <p>Manejo de estado simple de Zustand</p>
      <hr />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        <BlackBearCard />
        <PolarBearCard />
        <PandaBearCard />
        <Bears />
      </div>
    </>
  );
};

const BlackBearCard = () => {
  const increaseBlackBears = useBearStore((state) => state.increaseBlackBears);
  const blackBears = useBearStore((state) => state.blackBears);
  return (
    <WhiteCard centered>
      <h2>Osos Negros</h2>

      <div className="flex flex-col md:flex-row">
        <button onClick={() => increaseBlackBears(-1)}>-1</button>
        <span className="text-3xl mx-2 lg:mx-6"> {blackBears} </span>
        <button onClick={() => increaseBlackBears(1)}> +1</button>
      </div>
    </WhiteCard>
  );
};

const PolarBearCard = () => {
  const increasePolarBears = useBearStore((state) => state.increasePolarBears);
  const polarBears = useBearStore((state) => state.polarBears);
  return (
    <WhiteCard centered>
      <h2>Osos Polares</h2>

      <div className="flex flex-col md:flex-row">
        <button onClick={() => increasePolarBears(-1)}>-1</button>
        <span className="text-3xl mx-2 lg:mx-6"> {polarBears} </span>
        <button onClick={() => increasePolarBears(1)}> +1</button>
      </div>
    </WhiteCard>
  );
};

const PandaBearCard = () => {
  const increasePandaBears = useBearStore((state) => state.increasePandaBears);
  const pandaBears = useBearStore((state) => state.pandaBears);
  return (
    <WhiteCard centered>
      <h2>Osos Pandas</h2>

      <div className="flex flex-col md:flex-row">
        <button onClick={() => increasePandaBears(-1)}>-1</button>
        <span className="text-3xl mx-2 lg:mx-6"> {pandaBears} </span>
        <button onClick={() => increasePandaBears(1)}> +1</button>
      </div>
    </WhiteCard>
  );
};

const Bears = () => {
  const bears = useBearStore(useShallow((state) => state.bears));
  const doNothing = useBearStore((state) => state.doNothing);
  return (
    <WhiteCard>
      <h2>Osos</h2>

      <button onClick={doNothing}>Do Nothing</button>

      <pre>{JSON.stringify(bears, null, 2)}</pre>
    </WhiteCard>
  );
};
