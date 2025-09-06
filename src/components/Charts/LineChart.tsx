import { useState, useEffect } from 'react';
import { ChartData, generateData } from '../../utils/generateData';
import { drawLineChart } from '../../utils/drawLineChart';

interface Props {
  height: number;
  width: number;
}

const LineChart = ({ width, height }: Props) => {
  const [data, setData] = useState<ChartData[]>([]);

  useEffect(() => {
    if (data.length > 0) {
      drawLineChart({ containerId: 'container', width, height, data });
    } else {
      const chartData = generateData();
      setData(chartData);
    }
  }, [data, width, height]);

  return (
    <div>
      <h4> Line Chart - static fake data </h4>
      <div id="container"></div>
    </div>
  );
};

export default LineChart;
