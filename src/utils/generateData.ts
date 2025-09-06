export interface ChartData {
  label: number;
  value: number;
}

export const generateData = (): ChartData[] => {
  const chartData = [];

  for (let i = 0; i < 20; i++) {
    const value = Math.floor(Math.random() * i + 3);
    chartData.push({
      label: i,
      value,
    });
  }

  return chartData;
};
