# CIS 247 Web Application Programming II: Grand River Outfitters

This is your repo for the whole term. Every lab adds to the same web app for Grand River Outfitters, a made-up West Michigan outdoor gear shop.

## Getting started (Week 1)

1. Click **Use this template**, then **Create a new repository**. Leave **Owner** set to your own account, name it `cis247-yourlastname`, and leave it **Public**.
2. In your new repo, click **Code**, then the **Codespaces** tab, then **Create codespace on main**. The first start takes a few minutes.
3. When it opens, run this in the terminal at the bottom of the screen:

   ```
   node --version
   ```

   You should see a version that starts with `v26`.
4. Open `week01/LAB.md` and follow it.

## Every week after Week 1

On Monday, add that week's starter folder. For Week 2:

```
./get-week.sh 2
```

Then open that week's `LAB.md`.

## Running the store website

From inside a week's folder (for example `cd week01`):

```
npm start
```

A message pops up in the lower right corner. Click **Open in Browser** to see the site. Press **Ctrl+C** in the terminal to stop the server.

## Turning in a lab

1. Run `npm test` from inside the week's folder. Every test should pass.
2. Commit and push your work (Source Control panel on the left, or `git add .`, `git commit -m "Week 1 lab"`, `git push`).
3. On your repo's GitHub page, a green check next to your latest commit means every test passed. A red X means at least one test failed; click it to see which one.
4. Submit your repo link in Canvas.

## Saving your Codespaces hours

Your GitHub account includes free Codespaces hours each month. A Codespace uses hours whenever it's running, even if you walked away.

- When you're done, stop it: click **Codespaces** in the lower left corner, then **Stop Current Codespace**.
- Use one Codespace for the whole term. Don't create a new one each week.
- Apply for GitHub Education with your GRCC email to get more free hours.
