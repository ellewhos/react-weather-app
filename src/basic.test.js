test('基础测试 - 1+1=2', () => {
  expect(1 + 1).toBe(2);
});

describe('示例测试套件', () => {
  it('应该通过基础测试', () => {
    expect(true).toBe(true);
  });
});
