# Snip ✂️

The website for **Snip**, a fictional online clothing store. Customers can browse and filter clothes, fill a cart, edit their profile and check out.

Built as Capstone 3 for the Year Up United Software pathway.

**The API behind it:** [clothing-store-api](https://github.com/alinarashid/clothing-store-api)

---

## Screenshots

| Before (starter) | After |
|---|---|
| ![Starter store](screenshots/before.png) | ![Snip home page](screenshots/home.png) |

| Cart | Profile |
|---|---|
| ![Cart page](screenshots/cart.png) | ![Profile page](screenshots/profile.png) |

---

## The idea

The starter site had a lot of colors and borders, and the clothes were the smallest thing on the page. I wanted the clothes to stand out, so I kept everything else black and white. The one playful detail is **stitching**: dashed lines that look like thread.

---

## What I added

**Look and feel**
- New name, logo and black and white theme
- Bigger product photos, all the same size, four in a row
- Stitches that move around a product when you hover over it
- A logo that gets cut in half and sewn back together when you click it
- A top bar that stays on screen while you scroll

**Cart**
- Plus and minus buttons, and a Remove button for each item
- A total for each item and for the whole cart
- A **Check out** button that places the order and shows the order number
- A friendly message when the cart is empty

**Profile**
- Shows your saved details as plain text
- Edit, Save changes and Cancel buttons

---

## What I fixed

| Problem | Fix |
|---|---|
| Both price sliders said "Minimum Price" | The second one now says "Maximum Price" |
| The cart icon counted different products, so 5 items could show as 2 | It now adds up the quantities |
| The page had two scrollbars | Only the page scrolls now |

---

## Run it yourself

1. Start the [API](https://github.com/alinarashid/clothing-store-api) first. The website expects it at `http://localhost:8080`.
2. Clone this repo and open a terminal in its folder.
3. Start a local server:
   ```bash
   python3 -m http.server 5500
   ```
4. Open `http://localhost:5500` in your browser.

---

## Built with

HTML · CSS · JavaScript · Bootstrap · Axios · Mustache

---

**Alina Rashid** · [GitHub](https://github.com/alinarashid) · [LinkedIn](https://www.linkedin.com/in/rashid-alina/)

*Snip is a made-up store for a class project. The starter code came from Year Up United.*
