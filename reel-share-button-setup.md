# "Send to Dinner Ideas" share button (working setup, December 11, 2026)

When Harrison (or Selina) finds a reel on Instagram, TikTok or Facebook, he taps **Share → Send to Dinner Ideas**. The reel shows up in the **Reels** tab of Dinner Plan. It takes one tap, costs nothing and doesn't need a new app.

How it works: the iPhone sends the reel link to the Google Form **Dinner Reel Ideas** (sfpierce19 account). The form saves it as a row in its responses Google Sheet. Dinner Plan reads that sheet through your Google sign-in, so the sheet stays private and you don't need to publish it. The **Delete** button on a reel in the app removes its row from the sheet.

---

## The form (already built)

- Questions, in this order: **Reel Link** (required), **What is it?**, **Shared By** (multiple choice: Harrison / Selina)
- Settings: collects no email addresses, no 1-response limit, published to anyone with the link
- Field codes:
  - Reel Link = `entry.796868170`
  - What is it? = `entry.1438733622` (the shortcut doesn't use it)
  - Shared By = `entry.978502658`
- Responses sheet ID: `1lPcwnCCNLg6bcC-2gXuYeIOlMVlYHmfWN_Y5Pv7EzWE` (already set in the app's Settings)

> Don't rename, reorder or delete these questions. Google changes the codes when you do, and the shortcut stops working without any error.

---

## The shortcut (already built on Selina's iPhone)

On this iOS version, the **Get contents of** action has no Method or Request Body options. So the shortcut sends everything inside the link instead. The actions, in order:

1. **Receive** **URLs** and **Text** from **Share Sheet** (turn on Show in Share Sheet with the ⓘ button at the bottom of the editor)
2. **Get URLs from** Shortcut Input
3. **URL Encode** the URLs
4. **Text** containing:
   `https://docs.google.com/forms/d/e/1FAIpQLScT7mHUx2i5zDP7zPQnDpM3VhHWzPDNEMVjWU5kHEvC01dN5w/formResponse?entry.978502658=Harrison&submit=Submit&entry.796868170=`
   followed by the **URL Encoded Text** variable
5. **Get contents of** the Text
6. **Show Notification**: `Sent to Dinner Plan`

Tips:

- If you're copying the long link from your computer to your phone, text it to yourself or put it in Notes. Your Mac's clipboard and your iPhone's clipboard are separate.
- For your own copy, duplicate the shortcut and change `Harrison` to `Selina`. The name has to match the form's choice exactly.

**Give it to Harrison:** in Shortcuts, press and hold the shortcut, tap **Share**, then **Copy iCloud Link**, and text it to him. He taps the link, then **Add Shortcut**.

---

## Using it

- **Instagram:** tap the paper airplane, then **Share to…** or **More**, then **Send to Dinner Ideas**.
- **TikTok:** tap **Share**, then **More**, then **Send to Dinner Ideas**.
- **Facebook:** tap **Share**, then **More options**, then **Send to Dinner Ideas**.
- The first time, tap **Edit Actions** in the share menu and add it to Favorites.
- Test it with the share sheet, not the play button. The play button has no reel to send.

**Deleting duplicates:** in the app's Reels tab, tap **Delete** under the reel, then **Yes, delete**. The row comes out of the sheet, so the reel disappears on both phones.
