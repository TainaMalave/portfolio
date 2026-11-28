---
title: Building a Discord bot that watches WoW Token prices
date: 2026-11-28
draft: true   # TODO: finish the wrap-up, then change to false to publish
category: Side projects
tags: [JavaScript, Discord]
description: How I built a small JavaScript Discord bot that pings me when the WoW Token hits my target price.
cover: cover.svg
coverAlt: "A line chart of the WoW Token price falling until it crosses a dashed target line, labeled: target hit, ping sent"
coverCaption: "[Cover image or screenshot of the bot's alert]"
---

I wanted to know the moment the WoW Token dropped to a price I was willing to pay, without refreshing a website all day. So I built a small Discord bot in JavaScript that does the watching for me.

## What it does

- Checks the current WoW Token price on a schedule
- Compares it against a target price I set
- Pings me in Discord when the price hits the target

## The core loop

The whole thing comes down to one function that runs every few minutes. The target lives in an environment variable, so I can change it without touching the code: `TARGET_PRICE`.

```js {filename="bot.js"}
const TARGET = Number(process.env.TARGET_PRICE);

async function checkPrice() {
  const price = await getTokenPrice(); // your price source here
  if (price <= TARGET) {
    await channel.send(`<@${USER_ID}> WoW Token is at ${price}g`);
  }
}

setInterval(checkPrice, 15 * 60 * 1000);
```

## What's next

Right now the bot only pings me. I'm thinking about opening it up so other players can set their own price alerts, which means adding per-user targets and a few safeguards.

*[Wrap-up: what you learned, links to the repo, and how readers can reach you.]*
