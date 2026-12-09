module.exports = (api) => {
  const isDev = api.env('development');
  return {
    presets: [
      ['@babel/preset-env', { targets: { browsers: ['> 1%', 'last 2 versions', 'not dead'] } }],
      ['@babel/preset-react', { runtime: 'automatic' }],
      '@babel/preset-typescript',
    ],
    plugins: [
      ...(isDev ? ['react-refresh/babel'] : []),
      [
        'prismjs',
        {
          languages: [
            'javascript',
            'css',
            'markup',
            'cpp',
            'bash',
            'docker',
            'go',
            'json',
            'markdown',
            'python',
            'jsx',
            'tsx',
            'scss',
            'typescript',
          ],
          plugins: ['autolinker', 'command-line'],
          theme: 'default',
          css: true,
        },
      ],
    ],
  };
};
