# Week 1 Lab: Open for Business

Grand River Outfitters wants a website, and the last developer left the server half finished. The owner says the About page is missing, the mobile app team can't read the status check, the product count is wrong, and two features were never written. Your job: fix it.

Everything happens in the `week01` folder. The tests tell you when each task is done.

## Step 1: Run the server

In the terminal:

```
cd week01
npm start
```

A message pops up in the lower right corner. Click **Open in Browser**. You should see the home page. Now add `/about` to the end of the address in the browser's address bar and press Enter. You get "Cannot GET /about." That's Task 1.

Try `/products/count` and `/api/status` too. When you're done looking, go back to the terminal and press **Ctrl+C** to stop the server.

## Step 2: Run the tests

```
npm test
```

Write down how many tests passed and how many failed. You'll need these numbers for Question 1 below.

## Step 3: The tasks

All five tasks are in `src/app.js`. Read the comment above each one. Run `npm test` after each task: the tests named for that task should pass.

1. **Task 1, About page:** visitors get "Cannot GET /about." Fix the route.
2. **Task 2, status check:** `/api/status` should send JSON, not plain text. Fix it.
3. **Task 3, product count:** with 5 products, the page says "We carry 51 products." Fix it.
4. **Task 4, store hours:** write the `/hours` route. Build the list from the `hours` array with a loop.
5. **Task 5, not found page:** write a handler that sends status 404 and "Sorry, we can't find that page." for any path no route matches.

Don't change any file in the `test` folder. Change the code until the tests pass.

Tip: when the server is running, it doesn't see your changes until you restart it. Press **Ctrl+C**, then `npm start` again. Or use `npm run dev`, which restarts the server every time you save.

## Step 4: Explain It

Answer these right here in this file, under each question. Two to four sentences each.

**Question 1.** When you first ran `npm test`, how many tests passed and how many failed? One of Task 5's tests passed before you wrote any Task 5 code. Which one, and why did it pass?

> Your answer:

**Question 2.** Before your fix, `/products/count` said "We carry 51 products." Explain exactly how JavaScript got 51 from that line of code, and what your fix changed.

> Your answer:

**Question 3.** Your not found handler has to come after every route in `app.js`. What would happen to the home page if you put it at the top instead? How do you know?

> Your answer:

## Step 5: Turn it in

1. Run `npm test` one last time. Every test should pass.
2. If an AI wrote any code you used, note it below (file, route, and tool). See "How to Use AI in This Course" in Start Here.
3. Commit and push.
4. Check for the green check on GitHub.
5. Submit your repo link in Canvas.

> AI help (if any):
