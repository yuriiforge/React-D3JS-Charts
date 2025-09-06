import { useEffect, useState } from 'react';
import {
  getURLData,
  drawChart,
  HistogramData,
} from '../../utils/histogramUtils';

interface Props {
  width: number;
  height: number;
}

const Histogram = ({ width, height }: Props) => {
  const jsonURL = 'https://api.openbrewerydb.org/v1/breweries';
  const [data, setData] = useState<HistogramData[]>([]);

  useEffect(() => {
    if (data.length > 0) {
      drawChart('histogram', width, height, data);
    } else {
      getURLData(jsonURL).then(setData);
    }
  }, [data, width, height]);

  return (
    <div>
      <h4>Histogram – Brewery States</h4>
      <div id="histogram" />
    </div>
  );
};

export default Histogram;
