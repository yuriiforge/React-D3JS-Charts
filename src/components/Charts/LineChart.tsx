import { useState, useEffect } from 'react';
import { ChartData, generateData } from '../../utils/generateData';
import { drawChart } from '../../utils/drawChart';

interface Props {
  height: number;
  width: number;
}

const LineChart = ({ width, height }: Props) => {
  const [data, setData] = useState<ChartData[]>([]);

  useEffect(() => {
    if (data.length > 0) {
      drawChart({ containerId: 'container', width, height, data });
    } else {
      const chartData = generateData();
      setData(chartData);
    }
  }, [data, width, height]);

  return <div id="container"></div>;
};

export default LineChart;
