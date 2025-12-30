import { celsiusToFahrenheit } from './weather';

test('正确将 0 摄氏度转换为 32 华氏度', () => {
  expect(celsiusToFahrenheit(0)).toBe(32);
});

test('正确将 30 摄氏度转换为 86 华氏度', () => {
  expect(celsiusToFahrenheit(30)).toBe(86);
});
