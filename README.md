# trip-kl-map

An interactive trip map for a 3-day family trip to Kuala Lumpur (Plan B: Saturday to Monday).
A small car drives along the real roads from one stop to the next, and each stop shows a card
with the distance, travel time, schedule and cost. The text in the app is in Malay.

**Open it online:** https://mierul01.github.io/trip-kl-map/

It works on phone and PC, needs no install and no account.

---

## What you can do

| Feature | How it works |
| --- | --- |
| Follow the trip step by step | **Seterusnya** (next) and **Sebelum** (previous) drive the car to the next or previous stop. |
| Play the whole trip | **Jalan auto** drives through every stop by itself, waiting a few seconds at each one. Tap it again to stop. |
| Jump to any place | Tap a pin on the map, or a step in the bottom strip. The car drives there first, and the place card opens when it arrives. |
| One tap is enough | While the car is driving, extra taps are ignored, so it always finishes the drive. |
| Watch the arrival | On long drives the map zooms in near the end and follows the car to the door. |
| Real roads | Routes follow the actual streets (OpenStreetMap routing), even when zoomed right in. Short hops are walked, longer ones are driven. |
| Schedule and costs | The calendar icon at the top opens **Jadual dan Kos**: every day's plan and the total cost. |
| Light and dark | The half-filled circle icon cycles **Ikut waktu** (the map follows the time of each step: day, evening, night), **Mod cerah** (always light) and **Mod gelap** (always dark). |
| Two maps | The globe icon switches between the **real street map** and a **cartoon game map** (a drawn world of forests, villages, water and fields with game-style roads and buttons). |
| Keyboard | On PC, the left and right arrow keys go to the previous and next stop. |

The style and map choices are remembered on each device.

## The trip

**Day 1, Saturday**

1. Afternoon: Condo Brezza, check in and swim in the pool
2. Maghrib: Masjid Jamek Kampung Baru, prayers
3. Night: Kampung Baru, walk and dinner (RM200)
4. Night: Jambatan Saloma, photos of the lit bridge
5. Night: walk to the KLCC park and fountain
6. Late night: drive back to the condo

**Day 2, Sunday**

1. Morning: breakfast in Kampung Baru
2. Morning: Aquaria KLCC (RM55 x 6 = RM330)
3. Afternoon: back to the condo pool
4. Maghrib: Masjid Jamek Kampung Baru
5. Night: dinner at a restaurant in Kampung Baru (RM200)

**Day 3, Monday**

1. Morning: free time, pack and check out
2. Afternoon: IOI City Mall, cinema (RM25 x 6 = RM150)
3. Afternoon: photobooth, then home

**Total cost: RM880**

## Opening a given step by link

Add these to the address to open a specific step:

| Option | Meaning | Example |
| --- | --- | --- |
| `hari` | Day (1 to 3) | `?hari=2` |
| `langkah` | Step within that day | `?hari=1&langkah=3` |
| `zum` | Map zoom (10 or more, 16 is street level) | `?hari=1&langkah=4&zum=17` |
| `#jadual` | Open the schedule page | `/#jadual` |

Example: https://mierul01.github.io/trip-kl-map/?hari=1&langkah=3 opens Day 1 at Kampung Baru.

## Running it on your own computer

You need [Node.js](https://nodejs.org) (any recent version).

```
node server.js
```

Then open http://localhost:5500 on the PC. The server also prints a **Phone** link
(for example `http://192.168.0.25:5500`): open it on a phone connected to the same Wi-Fi.

You can also just open `index.html` straight in a browser. The server is only there so a phone can reach it.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app: page, styles, map logic, trip data and road routes, in one file. |
| `server.js` | A tiny local server on port 5500 for testing on PC and phone. |
| `README.md` | This file. |

There is no build step and nothing to install. The map library (Leaflet 1.9.4) and the fonts
load from public CDNs, and the street map tiles come from OpenStreetMap.

## Changing the trip

All the trip data is near the top of the script in `index.html`:

- **`P`**: the places. Each has its map position (`ll`), name, area, icon and the text shown on its card.
- **`DAYS`**: the plan. One list per day; each step has the place (`at`), time of day (`t`),
  title (`a`), description (`d`) and, if it costs money, the amount (`c`) and a cost label (`cl`).
- **`COSTS`**: the lines on the cost page.
- **`R`**: the road route between every pair of places (distance in metres, time in seconds,
  car or walk, and the list of points along the road).

If you add a new place, it also needs routes in `R` to every other place, or the car will
jump there instead of driving.

## Updating the online version

The online site is served by GitHub Pages from the `main` branch. After changing `index.html`:

```
git add index.html
git commit -m "Describe the change"
git push origin main
```

GitHub rebuilds the site in about a minute. On a phone, close and reopen the tab if it still shows the old version.

## Notes

- The repository and the site are public, so anyone with the link can see the plan and the places on it.
- If a phone has "reduce motion" or battery saver on, the car still drives, but the camera
  jumps instead of flying between views.
- Map data © OpenStreetMap contributors.
