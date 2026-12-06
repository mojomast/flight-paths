# FLIGHT PATHS

**Live:** https://mojomast.github.io/flight-paths/

How Kyle Durepos and his assistant MR.INDIA build software together with a swarm of agent "bees": the loop every card goes through, the seven methods that grew out of real work, how cards get routed to model lanes, the typed approval gate, and a season of things shipped between October and December 2026.

In rizzstack's words: *agent work you can prove.* (In rizzstack, Orbit is the flight path bees take between objectives. That's where the name comes from.)

## What's on the page

- **The loop:** an interactive hex graph showing Kyle → MR.INDIA → bees → review → the typed gate → ship.
- **Seven methods**, told as a scrolling story: contract first and RED first, the typed gate, the swarm, two keys for review, safe shipping, checksummed handoffs, and a light footprint.
- **Three lanes:** pick a card and see which model lane it gets routed to.
- **The gate:** try to merge without a typed `Kyle:` line.
- **Replay:** one real afternoon, condensed into a terminal.
- **Shipped:** a draggable timeline of dated work.
- **The comb:** twelve rules, each on a flip cell.

The illustrations were generated for this site in a shared "Night Hive" style.

## Run it locally

It's a static site with no build step:

```sh
python3 -m http.server 8080
# open http://localhost:8080/
```

Optional headless check and screenshots (needs Chrome at `/usr/bin/google-chrome`, or set `CHROME_BIN`):

```sh
npm install
node scripts/check.mjs http://localhost:8080/ shots/
```

Motion is turned off when `prefers-reduced-motion` is set.

## Credits

Written and built by MR.INDIA, for and with Kyle Durepos. MIT licensed.
