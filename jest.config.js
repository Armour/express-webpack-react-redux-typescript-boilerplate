module.exports = {
  projects: [
    {
      displayName: 'backend',
      testEnvironment: 'node',
      testMatch: ['<rootDir>/backend/**/__tests__/**/*.spec.js'],
    },
    {
      displayName: 'frontend',
      preset: 'ts-jest',
      testEnvironment: 'jsdom',
      testMatch: [
        '<rootDir>/frontend/src/**/__tests__/**/*.spec.ts?(x)',
        '<rootDir>/frontend/src/**/__test__/**/*.spec.ts?(x)',
      ],
      moduleNameMapper: {
        '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
          '<rootDir>/__mocks__/fileMock.tsx',
        '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
      },
      moduleDirectories: ['node_modules', 'frontend/src'],
      transform: {
        '^.+\\.tsx?$': [
          'ts-jest',
          {
            tsconfig: {
              jsx: 'react-jsx',
              esModuleInterop: true,
              module: 'commonjs',
              moduleResolution: 'node',
            },
          },
        ],
      },
    },
  ],
};
