/* ════════════════════════════════════════════════════════════════════
   THE ONLY PLACE TO EDIT THE INSTAGRAM NUMBERS.

   index.html and partner.html both read from this file, so the two
   pages can never drift apart.

   ── How to update ───────────────────────────────────────────────────
   Every number here is typed by hand. Nothing writes to this file.

     Instagram app → Professional dashboard → Insights → 90 days
     → copy the figures into `values` and `audience`
     → commit and push; pushing to main is the deploy

   Keep `period` honest: if you read a different window, say so. The
   tiles, the hero line and the audience charts all come from here, so
   one edit updates both pages at once.

   ── What these numbers are ──────────────────────────────────────────
   `values` is a ROLLING 90-DAY reading, straight off the dashboard.
   Instagram retains only 90 days and publishes no lifetime total, so
   that is the only views figure it will vouch for. Do not relabel it
   "all time" — the site did once, over a number that was itself a
   90-day reading, and the mislabel is what made it wrong.

   Source: Instagram Graph API v27.0 (3 contiguous 30-day windows,
   2026-10-03 to 2027-01-01 UTC) & live profile, read 01 Jan 2027.
   ════════════════════════════════════════════════════════════════════ */

window.SAM_METRICS = {

  period : 'Last 90 days',

  values: {

    /* shown on index.html and partner.html */
    views       : 5065243,
    interactions: 288416,
    followers   : 13433,
    posts       : 211,

    /* kept for reference — not displayed as a tile.
       Note: Graph API v27 caps deduplicated `reach` at 30-day windows
       (867,062 / 1,029,544 / 733,346), so 90-day unique reach is not
       summed here; `reached` holds the latest 30-day unique reach only. */
    reelViews    : 4880559,  // Reels are 4.88M (96.4%) of the 5.07M
    reached      : 733346,   // latest 30-day unique viewers (2026-12-02 to 2027-01-01)
    profileViews : 58126,    // 90-day profile visits
    netFollowers : 3287      // 4,570 follows - 1,283 unfollows over 90 days

  },

  /* The rounded, cross-platform line in the HERO — not the stat tiles.
     The tiles below print `values`, exact and Instagram-only. This is
     the marketing line at the top of the page, rounded DOWN so every
     figure is a floor: Instagram alone clears 5M views, 280K interactions
     (219K likes + 46K shares + 14K saves + 3.7K comments) over 90 days,
     and 13,433 followers. */
  hero: {
    views    : '5M+',
    likes    : '280K+',
    followers: '13,400+'
  },

  /* Top single Reel (lifetime views, Dc4YskjK6tQ, Matterhorn 4,400 m
     descent, posted 4 Sep 2026; 3,903,496 reach, 353,522 interactions). */
  topReel: 4939760,

  /* Audience dashboard on index.html. Percentages are NUMBERS, not
     strings — index.html draws the bars from them, so a change here
     changes the chart. Age stays in age order (an ordered scale reads
     wrong sorted by size); countries are ranked.
     Source: Instagram Graph API v27.0 follower_demographics (last_90_days,
     n = 13,358 followers with demographic data), read 01 Jan 2027.
     Gender excludes 2,587 unspecified (5,204 F / 5,567 M = 10,771 known),
     matching the Instagram app. Held back deliberately, not rendered:
     97.3% of 90-day views come from non-followers, and 13–17 is 0.7%. */
  audience: {
    gender: [
      { k:'Women', v:48.3 },
      { k:'Men',   v:51.7 }
    ],
    age: [
      { k:'18–24', v:7.3  },
      { k:'25–34', v:33.5 },
      { k:'35–44', v:31.7 },
      { k:'45–54', v:14.1 },
      { k:'55–64', v:8.0  },
      { k:'65+',   v:4.8  }
    ],
    countries: [
      { k:'United States',  v:14.1 },
      { k:'India',          v:9.2  },
      { k:'United Kingdom', v:8.6  },
      { k:'Germany',        v:5.7  },
      { k:'Philippines',    v:5.3  }
    ]
  }

};

(function(){
  var M = window.SAM_METRICS;
  if(!M || !M.values) return;
  var fmt = function(n){
    try { return n.toLocaleString('en-US'); } catch(e){ return String(n); }
  };
  document.querySelectorAll('[data-metric]').forEach(function(el){
    var k = el.getAttribute('data-metric'), v = M.values[k];
    if(v === undefined || v === null) return;
    el.setAttribute('data-to', v);      /* keeps the count-up animation honest */
    el.textContent = fmt(v);
  });
  document.querySelectorAll('[data-metric-period]').forEach(function(el){
    if(M.period) el.textContent = M.period;
  });
  document.querySelectorAll('[data-metric-top]').forEach(function(el){
    el.textContent = fmt(M.topReel || M.values.views);
  });
})();
