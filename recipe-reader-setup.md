# Set up the recipe reader (about 5 minutes, one time)

The grocery list gets ingredients from each pin's recipe page. Your browser can't read other websites directly, so this small free helper does it from your Google account. It only sends back the ingredient list.

Do this on a computer, signed in to your **sfpierce19** Google account.

1. Go to **script.google.com** and click **New project**.
2. Click **Untitled project** at the top and rename it to **Dinner Plan recipe reader**.
3. Delete everything in the code box. Then open `recipe-reader.gs`, copy all of it, and paste it in.
4. Click the **Save** icon (the floppy disk).
5. Click **Deploy** (blue, top right), then **New deployment**.
6. Click the gear next to "Select type" and choose **Web app**. Then fill in:
   - **Description:** Dinner Plan
   - **Execute as:** Me
   - **Who has access:** Anyone. The app has to be able to reach it without signing in. It only returns ingredient lists.
7. Click **Deploy**. Google asks you to authorize the script:
   - Click **Authorize access** and pick your sfpierce19 account.
   - You'll see "Google hasn't verified this app." Click **Advanced**, then **Go to Dinner Plan recipe reader (unsafe)**. This is your own script, so it's safe.
   - Click **Allow**. The only permission it asks for is to connect to outside websites.
8. Copy the **Web app URL**. It starts with `https://script.google.com/macros/s/` and ends with `/exec`.
9. In Dinner Plan, tap the gear on Home, scroll to **Google**, and paste it into **Recipe reader link**.

## Check it works

Paste this into a browser, putting your Web app URL in place of `YOUR-LINK`:

`YOUR-LINK?url=https://www.allrecipes.com/recipe/16354/easy-meatloaf/`

You should see a short list of ingredients.

## Good to know

- **Most recipe sites work.** A few hide their ingredients from helpers like this. The grocery list names those dinners, so you can add their items yourself.
- **Each recipe is read once.** The list is saved, so it's quick after the first time.
- **If you ever change the code,** use **Deploy → Manage deployments → Edit → New version**. That keeps the same link.
- **It's free.** Google allows far more lookups per day than you'll use.
