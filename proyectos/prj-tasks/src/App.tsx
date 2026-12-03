import Contador from './components/Contador';
import TaskBoard from './components/TaskBoard';

function App() {
  return (
    <>
      <Contador room={'A15'} capacity={29} />
      <Contador room={'A10'} capacity={15} />
      <TaskBoard />
    </>
  );
}

export default App;
