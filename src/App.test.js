// App.test.jsx 
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';

// 全局模拟fetch
beforeAll(() => {
  global.fetch = jest.fn();
});

// 每个测试后重置mock
afterEach(() => {
  jest.clearAllMocks();
});

test('调试：搜索城市后显示天气数据', async () => {
  const mockWeatherData = {
    weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
    main: { temp: 25, humidity: 50, feels_like: 27 },
    wind: { speed: 3 },
    sys: { sunrise: 1625190000, sunset: 1625233200, country: 'CN' },
    name: 'Beijing',
  };

  // 模拟fetch：无论调用多少次，都返回天气数据（解决两次调用URL相同的问题）
  global.fetch.mockResolvedValue({
    ok: true,
    json: async () => mockWeatherData,
  });

  // 渲染组件
  render(<App />);

  // 输入并提交
  const input = screen.getByPlaceholderText('输入城市英文名 (如: London)...');
  const button = screen.getByText('搜索');
  fireEvent.change(input, { target: { value: 'Beijing' } });
  fireEvent.click(button);

  // 验证fetch被调用
  await waitFor(() => {
    expect(fetch).toHaveBeenCalled();
    console.log('fetch实际调用次数:', fetch.mock.calls.length);
    console.log('fetch调用参数:', fetch.mock.calls[0][0]);
  });

  // 关键：等待组件渲染完成（增加超时时间，确保数据处理完成）
  // 使用findBy*系列方法（异步+等待），而不是getBy*
  const tempElement = await screen.findByText(/25°/, { timeout: 5000 });
  expect(tempElement).toBeInTheDocument();

  const cityElement = await screen.findByText(/Beijing, CN/i, { timeout: 5000 });
  expect(cityElement).toBeInTheDocument();

  // 可选：验证其他数据
  expect(await screen.findByText(/Clear/i)).toBeInTheDocument();
});