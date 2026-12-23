// Grand River Outfitters web server, Week 1.
// The last developer left this half finished. Read LAB.md, then fix it one task at a time.
import express from 'express';
import { storeName, products, hours } from './data.js';

const app = express();

// Home page. This one works. Use it as your example.
app.get('/', (req, res) => {
  res.send(`<h1>Welcome to ${storeName}</h1><p>Gear for West Michigan's rivers, lakes, and trails.</p>`);
});

// Task 1: the About page should be at /about, but visitors get "Cannot GET /about".
app.get('/abuot', (req, res) => {
  res.send(`<h1>About ${storeName}</h1><p>We've outfitted paddlers and campers on the Grand River since 1998.</p>`);
});

// Task 2: the status check should send JSON: { "store": "Grand River Outfitters", "open": true }.
// The mobile app team says it gets plain text instead.
app.get('/api/status', (req, res) => {
  res.send(`store: ${storeName}, open: true`);
});

// Task 3: with 5 products, this page says "We carry 51 products."
app.get('/products/count', (req, res) => {
  res.send('We carry ' + products.length + 1 + ' products.');
});

// Task 4: write the /hours route.
// It sends an <h1> that says "Store Hours", then a <ul> with one <li> per day, in order, like:
//   <li>Monday: 10 AM to 8 PM</li>
// Build the list from the hours array with a loop. Don't type the days by hand.


// Task 5: write a "not found" handler.
// Any path that no route above matches should get status 404 and the text:
//   Sorry, we can't find that page.
// Hint: use app.use() with no path, and put it after every route.


export default app;
