// Starts the web server. You don't need to change this file.
import app from './app.js';

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Grand River Outfitters is running at http://localhost:${port}`);
  console.log('Press Ctrl+C to stop the server.');
});
