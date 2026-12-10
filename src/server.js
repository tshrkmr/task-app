const { createApp } = require('./app');

const port = Number(process.env.PORT) || 3000;

createApp().listen(port, '127.0.0.1', (error) => {
  if (error) throw error;
  console.log(`Task app running at http://127.0.0.1:${port}`);
});
