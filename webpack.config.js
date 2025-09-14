const path = require('path');

module.exports = {
  mode: "production",
  entry: {
    "latest": './src/fakeConsole-4.0.js',
    "4.0": './src/fakeConsole-4.0.js',
    "3.0": './src/fakeConsole-3.0.js',
    "2.0": './src/fakeConsole-2.0.js',
    "1.0": './src/fakeConsole-1.0.js',
  },
  output: {
    filename: 'fakeConsole-[name].min.js',
    globalObject: 'this',
    library: {
      name: "FakeConsole",
      type: 'umd',
    },
    libraryExport: 'default',
    path: path.resolve(__dirname, 'dist'),
    clean: true,
  },
};