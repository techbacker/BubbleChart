import { BubbleChart } from './components/BubbleChart';

function App() {
  return (
   <div className="App">
      <BubbleChart width={950} height={650} margin={{ top: 80, right: 100, bottom: 60, left: 60 }}/>
   </div>
  );
}

export default App;