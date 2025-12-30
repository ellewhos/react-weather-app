import { render, screen } from '@testing-library/react';
import { WeatherCard } from './WeatherCard';
import '@testing-library/jest-dom';

test('组件应显示正确的城市名和温度', () => {
  render(<WeatherCard city="北京" temp="25" />);
  
  // 检查城市名是否在页面上
  expect(screen.getByText('北京')).toBeInTheDocument();
  // 检查温度是否正确显示
  expect(screen.getByRole('temperature')).toHaveTextContent('25°C');
});