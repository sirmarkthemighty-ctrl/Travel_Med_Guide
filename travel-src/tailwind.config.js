const path = require('path');

module.exports = {
  darkMode: 'class',
  presets: [require(path.join(__dirname, '..', 'shared', 'bedside-ui', 'tailwind.preset.js'))],
  content: [__dirname + '/app.jsx', __dirname + '/data.js', __dirname + '/shell.html'],
};
