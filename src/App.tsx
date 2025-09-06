import Histogram from './components/Charts/Histogram';
import LineChart from './components/Charts/LineChart';
import TimeSeries from './components/Charts/TimeSeries';
import './App.css';

const App = () => {
  return (
    <div className="App">
      <div className="row">
        <LineChart height={400} width={400} />
        <TimeSeries height={400} width={400} />
        <Histogram width={900} height={500} />
      </div>
    </div>
  );
};

export default App;
