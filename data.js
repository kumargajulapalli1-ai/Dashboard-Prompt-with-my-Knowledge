// Updated by the daily trade-gate run. Loaded by index.html.
window.TRADE_GATE_DATA = {
  "today": {
    "date": "Fri, 11-Dec-2026",
    "score": 73,
    "verdict": "TRADE",
    "justification": "Score 73/100 (10-Dec data) still clears the 65 gate on structure, low VIX and easing crude, but breadth was weak and no NIFTY 100 stock passed the 1.5x RVOL screen, so there are no qualifying setups; intraday Nifty 25,664 (-0.2%) is holding just above its 20-DMA.",
    "nifty_spot": 25719,
    "nifty_support": 25000,
    "nifty_resistance": 26000,
    "nifty_20dma": 25646,
    "nifty_50dma": 24169,
    "nifty_200dma": 24004,
    "event_warning": "No scheduled event within 24h. Intraday at 11:38 IST: after the Fed-hike sell-off Nifty opened 25,590 (-0.5%) and recovered to 25,664 (-0.2%, range 25,550-25,754), just above the 20-DMA 25,646; India VIX 14.91 (+2.7%, day high 15.39). A close below 25,646 would turn Structure Neutral.",
    "data_notes": "Manual intraday re-run 11:38 IST. Scoring unchanged and based on the last completed session (10 Dec). Re-checked on Kite: 10-Dec official close 25,719.45, 20/50-DMA recomputed (25,646 / 24,169; 200-DMA 24,004 from the 09:06 run), live Nifty 25,663.9 and India VIX 14.91 (quote 11:38:19 IST). Carried over from the 09:06 scheduled run (same 10-Dec session): 15-Dec option-chain OI (PCR 0.61, CE 26,000, PE 25,000), sector relative returns and breadth, RVOL screen (best Zydus Life 1.2x), and web readings: Quantsapp FII/DII and participant futures, CNBC-TV18 breadth, Tickertape MMI 42.25, Brent/DXY/US10Y/INR. FII long % derived; 8-Dec Adani Power block size not reported. Tracker and History rows for 2026-12-11 left unchanged.",
    "updated_at": "11-Dec-2026 11:38 IST (Manual intraday re-run 11:38 IST) · 3 PM scan 15:00 IST"
  },
  "indicators": [
    {
      "pillar": "A",
      "indicator": "Nifty Structure",
      "reading": "10-Dec close 25,719 · above 20D 25,646 & 50D 24,169 (200D 24,004) · CE wall 26,000 (+1.1%) · PE support 25,000 · live 11:38: 25,664 (-0.2%), still above 20D",
      "points": 20,
      "max": 20,
      "tag": "Bullish"
    },
    {
      "pillar": "A",
      "indicator": "India VIX",
      "reading": "10-Dec close 14.52 · +0.5% on the day · below 15 · live 11:38: 14.91 (+2.7%), day high 15.39",
      "points": 15,
      "max": 15,
      "tag": "Bullish"
    },
    {
      "pillar": "B",
      "indicator": "FII/DII Flows & Futures",
      "reading": "FII +₹4,986 cr (10 Dec), 5-day −₹1,604 cr incl. −₹10,230 cr on 8 Dec (Adani Power block, size n/a) · DII +₹3,944 cr · FII index futures net short 84.7k, long ~26% (derived) and slipping",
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
      "reading": "0.61 (15-Dec weekly, all strikes, 10-Dec OI)",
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
      "reading": "None within 24h · US CPI & Fed hike already out · India CPI 14 Dec · weekly expiry Tue 15 Dec · intraday: 0.5% gap-down open recovered to -0.2%",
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
  "picks": [
    {
      "ticker": "AXISBANK",
      "sector": "NIFTY BANK",
      "setup": "Positional (3 PM): 10-day high breakout",
      "entry_low": 1464.5,
      "entry_high": 1471.8,
      "stop_loss": 1405.4,
      "target": 1582.7,
      "rr": 2.0,
      "rvol": 1.1,
      "justification": "Closed near the day's high above VWAP with a futures long buildup; 2–10 day hold, 33 shares (₹48,329)."
    }
  ],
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
      "picks": 1,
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
    },
    {
      "date": "2026-12-11",
      "score": 73,
      "verdict": "TRADE",
      "ticker": "AXISBANK",
      "sector": "NIFTY BANK",
      "setup": "Positional (3 PM): 10-day high breakout, close near high",
      "entry": 1464.5,
      "stop_loss": 1405.4,
      "target": 1582.7,
      "rr": "1:2.0",
      "status": "OPEN",
      "exit": null,
      "pnl_pct": null,
      "notes": "3 PM scan 15:00 IST, futures long buildup; exit by 10th session. Qty 33.",
      "qty": 33
    }
  ],
  "settings": {
    "capital": 200000,
    "risk_pct": 0.01,
    "risk_per_trade": 2000,
    "max_position_pct": 0.4,
    "max_overnight_pct": 0.3,
    "risk_state": "NORMAL"
  },
  "watchlist": [
    {
      "date": "2026-12-11",
      "checked_at": "09:45",
      "sector": "NIFTY IT",
      "ticker": "COFORGE",
      "index": "MIDCAP 150",
      "setup": "Breakout above 20-day high 2,282",
      "buy_above": 2285,
      "stop_loss": 2148,
      "target": 2559,
      "rr": 2,
      "atr": 91.3,
      "qty": 14,
      "capital": 31990,
      "rel_1m": 2.9,
      "rel_1w": 1.4,
      "status": "NOT CONFIRMED",
      "price_945": 2236.2,
      "rvol": 0.7,
      "notes": "Below buy-above at 9:45, volume 0.7x of normal."
    },
    {
      "date": "2026-12-11",
      "checked_at": "09:45",
      "sector": "NIFTY IT",
      "ticker": "HCLTECH",
      "index": "NIFTY 100",
      "setup": "Breakout above 20-day high 1,605",
      "buy_above": 1606,
      "stop_loss": 1526,
      "target": 1765,
      "rr": 2,
      "atr": 53.1,
      "qty": 25,
      "capital": 40150,
      "rel_1m": 4.4,
      "rel_1w": 6.1,
      "status": "NOT CONFIRMED",
      "price_945": 1538.8,
      "rvol": 0.5,
      "notes": "Opened lower; volume 0.5x. Already 2.5 ATR above its 20-DMA."
    },
    {
      "date": "2026-12-11",
      "checked_at": "09:45",
      "sector": "NIFTY PSU BANK",
      "ticker": "BANKBARODA",
      "index": "NIFTY 100",
      "setup": "Breakout above 20-day high 298.4",
      "buy_above": 299,
      "stop_loss": 287.5,
      "target": 322,
      "rr": 2,
      "atr": 7.7,
      "qty": 173,
      "capital": 51727,
      "rel_1m": 3.4,
      "rel_1w": 2.5,
      "status": "NOT CONFIRMED",
      "price_945": 293.55,
      "rvol": 0.6,
      "notes": "Opened lower; volume 0.6x."
    },
    {
      "date": "2026-12-11",
      "checked_at": "09:45",
      "sector": "NIFTY PSU BANK",
      "ticker": "MAHABANK",
      "index": "MIDCAP 150",
      "setup": "Breakout above 20-day high 107.14",
      "buy_above": 107.2,
      "stop_loss": 101.5,
      "target": 118.6,
      "rr": 2,
      "atr": 3.8,
      "qty": 350,
      "capital": 37520,
      "rel_1m": 10.3,
      "rel_1w": 4.0,
      "status": "NOT CONFIRMED",
      "price_945": 102.99,
      "rvol": 0.7,
      "notes": "Fell 2.3% at the open; volume 0.7x."
    },
    {
      "date": "2026-12-11",
      "checked_at": "09:45",
      "sector": "NIFTY PSU BANK",
      "ticker": "BANKINDIA",
      "index": "MIDCAP 150",
      "setup": "Breakout above 20-day high 184",
      "buy_above": 184.1,
      "stop_loss": 174.4,
      "target": 203.5,
      "rr": 2,
      "atr": 6.4,
      "qty": 206,
      "capital": 37925,
      "rel_1m": 13.1,
      "rel_1w": 6.9,
      "status": "NOT CONFIRMED",
      "price_945": 178.06,
      "rvol": 0.7,
      "notes": "Below buy-above; volume 0.7x. Strongest relative strength but stretched."
    }
  ],
  "positional": [
    {
      "date": "2026-12-11",
      "sector": "NIFTY BANK",
      "ticker": "AXISBANK",
      "index": "NIFTY 100",
      "entry": 1464.5,
      "stop_loss": 1405.4,
      "target": 1582.7,
      "upside_pct": 8.1,
      "rr": 2.0,
      "atr": 39.4,
      "qty": 33,
      "capital": 48329,
      "close_range_pct": 98,
      "vol_vs_avg": 1.1,
      "delivery_oi": "Long buildup: futures OI +1.9% today with price +2.8%. Delivery % unavailable.",
      "status": "PICK",
      "scanned_at": "15:00",
      "notes": "Above its prior 10-day high 1,462.7 after a 5.8% range; above VWAP 1,449 and its 20/50/200 EMAs. Exit by the 10th session if neither level is hit. First scan, run by hand."
    }
  ]
};
