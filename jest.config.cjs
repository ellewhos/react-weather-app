// jest.config.cjs
module.exports = {
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    // 处理 CSS/SCSS 等样式文件
    '\\.(css|less|scss|sass)$': '<rootDir>/__mocks__/styleMock.js',
    // 处理图片文件
    '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/__mocks__/fileMock.js'
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest'
  }
};