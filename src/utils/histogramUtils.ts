import * as d3 from 'd3';

export interface HistogramData {
  state: string;
  frequency: number;
}

export const getURLData = async (jsonURL: string): Promise<HistogramData[]> => {
  const urlResponse = await fetch(jsonURL);
  const jsonResult = await urlResponse.json();

  const stateFreq: Record<string, number> = {};

  jsonResult.forEach((element: { state: string }) => {
    if (element.state) {
      stateFreq[element.state] = (stateFreq[element.state] || 0) + 1;
    }
  });

  const stateFreqArray: HistogramData[] = Object.keys(stateFreq).map((key) => ({
    state: key,
    frequency: stateFreq[key],
  }));

  return stateFreqArray.sort((a, b) => b.frequency - a.frequency);
};

export const drawChart = (
  containerId: string,
  width: number,
  height: number,
  data: HistogramData[]
) => {
  const margin = { top: 70, right: 50, bottom: 70, left: 50 };

  // clear previous chart
  d3.select(`#${containerId}`).selectAll('*').remove();

  const svg = d3
    .select(`#${containerId}`)
    .append('svg')
    .style('background-color', 'white')
    .attr('width', width)
    .attr('height', height)
    .append('g')
    .attr('transform', `translate(0,-${margin.bottom - 10})`);

  // scales
  const xScale = d3
    .scaleBand()
    .domain(data.map((d) => d.state))
    .rangeRound([margin.left, width - margin.right])
    .padding(0.1);

  const yScale = d3
    .scaleLinear()
    .domain([0, d3.max(data, (d) => d.frequency) ?? 0])
    .range([height - margin.bottom, margin.top]);

  const barColors = d3
    .scaleLinear<string>()
    .domain([0, d3.max(data, (d) => d.frequency) ?? 0])
    .range(['blue', 'red']);

  // x axis
  svg
    .append('g')
    .attr('transform', `translate(0,${height - margin.bottom})`)
    .call(d3.axisBottom(xScale))
    .selectAll('text')
    .style('text-anchor', 'end')
    .attr('dx', '-.8em')
    .attr('dy', '.15em')
    .attr('transform', 'rotate(-65)');

  // y axis
  svg
    .append('g')
    .attr('transform', `translate(${margin.left},0)`)
    .call(d3.axisLeft(yScale));

  // bars
  svg
    .selectAll('rect')
    .data(data)
    .enter()
    .append('rect')
    .attr('x', (d) => xScale(d.state)!)
    .attr('y', (d) => yScale(d.frequency))
    .attr('width', xScale.bandwidth())
    .attr('height', (d) => yScale(0) - yScale(d.frequency))
    .attr('fill', (d) => barColors(d.frequency))
    .attr('stroke', 'black')
    .attr('stroke-width', 1);
};
