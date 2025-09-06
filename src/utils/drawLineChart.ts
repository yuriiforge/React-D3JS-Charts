import * as d3 from 'd3';
import { ChartData } from './generateData';

interface DrawLineChartOptions {
  containerId: string;
  width: number;
  height: number;
  data: ChartData[];
}

export const drawLineChart = ({
  containerId,
  width,
  height,
  data,
}: DrawLineChartOptions) => {
  const margin = { top: 10, right: 50, bottom: 50, left: 50 };

  const yMinValue = d3.min(data, (d) => d.value) ?? 0;
  const yMaxValue = d3.max(data, (d) => d.value) ?? 0;
  const xMinValue = d3.min(data, (d) => d.label) ?? 0;
  const xMaxValue = d3.max(data, (d) => d.label) ?? 0;

  d3.select(`#${containerId}`).selectAll('*').remove();

  const svg = d3
    .select(`#${containerId}`)
    .append('svg')
    .attr('width', width + margin.left + margin.right)
    .attr('height', height + margin.top + margin.bottom)
    .append('g')
    .attr('transform', `translate(${margin.left},${margin.top})`);

  const xScale = d3
    .scaleLinear()
    .domain([xMinValue, xMaxValue])
    .range([0, width]);

  const yScale = d3
    .scaleLinear()
    .domain([yMinValue, yMaxValue])
    .range([height, 0]);

  svg
    .append('g')
    .attr('transform', `translate(0,${height})`)
    .call(d3.axisBottom(xScale));

  svg.append('g').call(d3.axisLeft(yScale));

  const line = d3
    .line<ChartData>()
    .x((d) => xScale(d.label))
    .y((d) => yScale(d.value));

  svg
    .append('path')
    .datum(data)
    .attr('fill', 'none')
    .attr('stroke', 'steelblue')
    .attr('stroke-width', 2)
    .attr('d', line);
};
