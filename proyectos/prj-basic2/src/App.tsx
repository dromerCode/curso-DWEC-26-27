import Contador from './components/Contador';

function App() {
  return (
    <>
      <Contador room={'A15'} capacity={29} />
      <Contador room={'A10'} capacity={15} />
    </>
  );
}

export default App;
