import * as d3 from 'd3';

export interface DataPoint {
  date: Date;
  value: number;
}

export const getURLData = async (csvURL: string): Promise<DataPoint[]> => {
  const parsedData = await d3.csv(csvURL, (d) => {
    return {
      date: d3.timeParse('%Y-%m-%d')(d.date as string) as Date,
      value: +d.value!,
    };
  });

  return parsedData as DataPoint[];
};

export const drawTimeSeries = (
  containerId: string,
  width: number,
  height: number,
  data: DataPoint[]
) => {
  const margin = { top: 10, right: 50, bottom: 50, left: 50 };

  // clear previous chart
  d3.select(`#${containerId}`).selectAll('*').remove();

  const svg = d3
    .select(`#${containerId}`)
    .append('svg')
    .attr('width', width + margin.left + margin.right)
    .attr('height', height + margin.top + margin.bottom)
    .append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  // X scale
  const x = d3
    .scaleTime()
    .domain(d3.extent(data, (d) => d.date) as [Date, Date])
    .range([0, width]);

  svg
    .append('g')
    .attr('transform', `translate(0,${height})`)
    .call(d3.axisBottom(x));

  // Y scale
  const y = d3
    .scaleLinear()
    .domain([0, d3.max(data, (d) => d.value) ?? 0])
    .range([height, 0]);

  svg.append('g').call(d3.axisLeft(y));

  // Line generator
  const line = d3
    .line<DataPoint>()
    .x((d) => x(d.date))
    .y((d) => y(d.value));

  svg
    .append('path')
    .datum(data)
    .attr('fill', 'none')
    .attr('stroke', 'steelblue')
    .attr('stroke-width', 1.5)
    .attr('d', line as any);
};
