import { useEffect, useState } from 'react';
import {
  drawTimeSeries,
  getURLData,
  DataPoint,
} from '../../utils/timeSeriesUtils';

interface Props {
  width: number;
  height: number;
}

const TimeSeries = ({ width, height }: Props) => {
  const csvURL =
    'https://raw.githubusercontent.com/holtzy/data_to_viz/master/Example_dataset/3_TwoNumOrdered_comma.csv';

  const [data, setData] = useState<DataPoint[]>([]);

  useEffect(() => {
    if (data.length > 0) {
      drawTimeSeries('timeseries-container', width, height, data);
    } else {
      getURLData(csvURL).then(setData);
    }
  }, [data, width, height]);

  return (
    <div>
      <h4>Time Series Chart</h4>
      <div id="timeseries-container"></div>
    </div>
  );
};

export default TimeSeries;
