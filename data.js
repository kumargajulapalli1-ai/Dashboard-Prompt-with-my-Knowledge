// Updated by the daily trade-gate run. Loaded by index.html.
window.TRADE_GATE_DATA = {
  "today": {
    "date": "Fri, 11-Dec-2026",
    "score": 73,
    "verdict": "TRADE",
    "justification": "Score 73/100 clears the 65 gate on price structure, low VIX, steady flows and easing crude, but breadth was weak (A/D about 0.5) and no NIFTY 100 stock passed the 1.5x RVOL screen, so there are no qualifying setups today.",
    "nifty_spot": 25719,
    "nifty_support": 25000,
    "nifty_resistance": 26000,
    "nifty_20dma": 25646,
    "nifty_50dma": 24169,
    "nifty_200dma": 24004,
    "event_warning": "No scheduled event within 24h. Overnight risk: the Fed hiked 25 bp and US indices fell about 3%; GIFT Nifty (~25,650) and the Kite pre-open (~25,600) point 0.3-0.5% lower, which would put Nifty back under its 20-DMA.",
    "data_notes": "Scheduled run 09:06 IST. Kite: 10 Dec official close 25,719.45 and DMAs, VIX 14.52, 15-Dec option-chain OI, sector indices and 21 NIFTY 100 stocks. Web: FII/DII and participant futures (10 Dec), NSE breadth, Tickertape MMI, Brent/DXY/US10Y/INR. Every screened stock failed RVOL >= 1.5 (best: Zydus Life 1.2x). Folder copy added manually 09:20 IST.",
    "updated_at": "11-Dec-2026 09:12 IST"
  },
  "indicators": [
    {
      "pillar": "A",
      "indicator": "Nifty Structure",
      "reading": "25,719 · above 20D 25,646 & 50D 24,169 (200D 24,004) · CE wall 26,000 (+1.1%) · PE support 25,000",
      "points": 20,
      "max": 20,
      "tag": "Bullish"
    },
    {
      "pillar": "A",
      "indicator": "India VIX",
      "reading": "14.52 · +0.5% on the day · below 15",
      "points": 15,
      "max": 15,
      "tag": "Bullish"
    },
    {
      "pillar": "B",
      "indicator": "FII/DII Flows & Futures",
      "reading": "FII +₹4,986 cr (10 Dec), 5-day −₹1,604 cr incl. −₹10,230 cr on 8 Dec (Adani Power block, size n/a) · DII +₹3,944 cr · FII index futures long ~26% (derived) and slipping",
      "points": 12,
      "max": 25,
      "tag": "Neutral"
    },
    {
      "pillar": "C",
      "indicator": "Advance-Decline",
      "reading": "NSE A/D about 1:2 (0.5) · 38 of 50 Nifty stocks fell as Nifty lost 0.94%",
      "points": 0,
      "max": 8,
      "tag": "Bearish"
    },
    {
      "pillar": "C",
      "indicator": "PCR",
      "reading": "0.61 (15-Dec weekly, all strikes)",
      "points": 4,
      "max": 6,
      "tag": "Neutral"
    },
    {
      "pillar": "C",
      "indicator": "MMI",
      "reading": "42.25 · fear zone (Tickertape)",
      "points": 6,
      "max": 6,
      "tag": "Bullish"
    },
    {
      "pillar": "D",
      "indicator": "Crude Oil",
      "reading": "Brent ~$89.6 on 10 Dec vs $92.94 on 3 Dec · about −3.6% over 5 sessions",
      "points": 6,
      "max": 6,
      "tag": "Bullish"
    },
    {
      "pillar": "D",
      "indicator": "DXY / US 10Y / INR",
      "reading": "DXY ~105.6 rising after Fed hike · US10Y ~4.91% down from ~5.02% · USD/INR ~92.7 flat",
      "points": 4,
      "max": 8,
      "tag": "Neutral"
    },
    {
      "pillar": "D",
      "indicator": "Event Calendar",
      "reading": "None within 24h · US CPI & Fed hike already out · India CPI 14 Dec · weekly expiry Tue 15 Dec",
      "points": 6,
      "max": 6,
      "tag": "Bullish"
    }
  ],
  "sectors": [
    {
      "sector": "NIFTY IT",
      "rel_1d": -0.91,
      "rel_1w": 6.53,
      "rel_1m": 3.55,
      "rel_1y": -9.09,
      "breadth_pct": 100,
      "phase": "Leading",
      "selected": true
    },
    {
      "sector": "NIFTY PSU BANK",
      "rel_1d": 0.85,
      "rel_1w": 3.72,
      "rel_1m": 7.24,
      "rel_1y": 18.59,
      "breadth_pct": 100,
      "phase": "Leading",
      "selected": true
    },
    {
      "sector": "NIFTY PHARMA",
      "rel_1d": 0.5,
      "rel_1w": 0.96,
      "rel_1m": 2.02,
      "rel_1y": 33.65,
      "breadth_pct": 100,
      "phase": "Leading",
      "selected": false
    },
    {
      "sector": "NIFTY BANK",
      "rel_1d": 0.28,
      "rel_1w": 0.66,
      "rel_1m": 4.22,
      "rel_1y": 8.63,
      "breadth_pct": 100,
      "phase": "Leading",
      "selected": true
    },
    {
      "sector": "NIFTY FMCG",
      "rel_1d": 0.48,
      "rel_1w": 0.2,
      "rel_1m": 2.39,
      "rel_1y": -9.39,
      "breadth_pct": null,
      "phase": "Leading",
      "selected": false
    },
    {
      "sector": "NIFTY AUTO",
      "rel_1d": 0.86,
      "rel_1w": 0.1,
      "rel_1m": -1.58,
      "rel_1y": 2.85,
      "breadth_pct": null,
      "phase": "Improving",
      "selected": false
    },
    {
      "sector": "NIFTY METAL",
      "rel_1d": -0.68,
      "rel_1w": -0.94,
      "rel_1m": -9.96,
      "rel_1y": 15.37,
      "breadth_pct": null,
      "phase": "Lagging",
      "selected": false
    },
    {
      "sector": "NIFTY ENERGY",
      "rel_1d": 0.37,
      "rel_1w": -1.68,
      "rel_1m": -3.85,
      "rel_1y": 6.82,
      "breadth_pct": null,
      "phase": "Lagging",
      "selected": false
    },
    {
      "sector": "NIFTY INFRA",
      "rel_1d": -0.39,
      "rel_1w": -1.91,
      "rel_1m": -4.29,
      "rel_1y": -0.62,
      "breadth_pct": null,
      "phase": "Lagging",
      "selected": false
    },
    {
      "sector": "NIFTY REALTY",
      "rel_1d": 0.3,
      "rel_1w": -2.15,
      "rel_1m": 1.57,
      "rel_1y": 6.58,
      "breadth_pct": null,
      "phase": "Weakening",
      "selected": false
    }
  ],
  "picks": [],
  "history": [
    {
      "date": "2026-12-10",
      "score": 47,
      "verdict": "NO TRADE",
      "nifty_close": 25963,
      "points": {
        "structure": 10,
        "vix": 15,
        "fii_dii": 0,
        "ad": 0,
        "pcr": 6,
        "mmi": 6,
        "crude": 6,
        "dxy_inr": 4,
        "events": 0
      },
      "picks": 0,
      "reason": "US CPI tonight; FII sold ₹10,230 cr with ~24% index-futures longs; narrow breadth.",
      "run": "Manual 09:40 IST"
    },
    {
      "date": "2026-12-11",
      "score": 73,
      "verdict": "TRADE",
      "nifty_close": 25719,
      "points": {
        "structure": 20,
        "vix": 15,
        "fii_dii": 12,
        "ad": 0,
        "pcr": 4,
        "mmi": 6,
        "crude": 6,
        "dxy_inr": 4,
        "events": 6
      },
      "picks": 0,
      "reason": "Gate cleared (73) on structure, low VIX and easing crude; weak breadth and no setup passed the RVOL screen.",
      "run": "Scheduled 09:06 IST"
    }
  ],
  "tracker": [
    {
      "date": "2026-12-10",
      "score": 47,
      "verdict": "NO TRADE",
      "ticker": "-",
      "sector": "-",
      "setup": "-",
      "entry": null,
      "stop_loss": null,
      "target": null,
      "rr": null,
      "status": "NO TRADE",
      "exit": null,
      "pnl_pct": null,
      "notes": "Below 65 gate: US CPI tonight, heavy FII selling with ~24% index-futures longs, narrow breadth. Manual run 09:40 IST."
    },
    {
      "date": "2026-12-11",
      "score": 73,
      "verdict": "TRADE",
      "ticker": "-",
      "sector": "-",
      "setup": "-",
      "entry": null,
      "stop_loss": null,
      "target": null,
      "rr": null,
      "status": "NO TRADE",
      "exit": null,
      "pnl_pct": null,
      "notes": "Score 73 clears the gate, but no qualifying setups: every screened NIFTY 100 stock in IT, PSU Bank, Bank and Pharma failed RVOL >= 1.5. Scheduled 09:06 IST."
    }
  ]
};
