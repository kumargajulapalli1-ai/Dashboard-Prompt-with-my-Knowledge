// Updated by the daily trade-gate run. Loaded by index.html.
window.TRADE_GATE_DATA = {
  "today": {
    "date": "Thu, 10-Dec-2026",
    "score": 47,
    "verdict": "NO TRADE",
    "justification": "Score 47/100 is below the 65 gate: US CPI lands at 19:00 IST today, FIIs sold ₹10,230 cr on 8 Dec with index-futures longs near 24%, and breadth was narrow on 9 Dec. Even neutral FII scoring would give 59, still below the gate.",
    "nifty_spot": 25963,
    "nifty_support": 25700,
    "nifty_resistance": 26000,
    "nifty_20dma": 25623,
    "nifty_50dma": 24111,
    "nifty_200dma": 24004,
    "event_warning": "US November CPI at 19:00 IST today (10 Dec). The FOMC decision was due at 00:30 IST; its outcome could not be confirmed from sources at run time.",
    "data_notes": "Manual run at 09:40 IST (the 08:40 schedule missed because the computer was offline). Kite: 9 Dec official close 25,963 and DMAs, VIX 14.46, 15-Dec option chain OI; live at 09:40 Nifty 25,930 (-0.13%), VIX 14.21. Web: FII/DII 8 Dec (9 Dec provisional not found), participant OI 4 Dec, NSE breadth 9 Dec, Tickertape MMI, Brent/DXY/US10Y 8 Dec.",
    "updated_at": "10-Dec-2026 09:45 IST"
  },
  "indicators": [
    {
      "pillar": "A",
      "indicator": "Nifty Structure",
      "reading": "25,963 · above 20D 25,623 & 50D 24,111 (200D 24,004) · CE wall 26,000 only 0.1% above · PE support 25,700",
      "points": 10,
      "max": 20,
      "tag": "Neutral"
    },
    {
      "pillar": "A",
      "indicator": "India VIX",
      "reading": "14.46 · +0.2% on the day · below 15",
      "points": 15,
      "max": 15,
      "tag": "Bullish"
    },
    {
      "pillar": "B",
      "indicator": "FII/DII Flows & Futures",
      "reading": "FII −₹10,230 cr on 8 Dec (mostly an Adani Power block), 5-day −₹9,810 cr · DII +₹14,879 cr · FII index-futures long 24% (4 Dec)",
      "points": 0,
      "max": 25,
      "tag": "Bearish"
    },
    {
      "pillar": "C",
      "indicator": "Advance-Decline",
      "reading": "NSE 1,669 adv / 1,948 dec = 0.86 while Nifty closed +0.11% (narrow)",
      "points": 0,
      "max": 8,
      "tag": "Bearish"
    },
    {
      "pillar": "C",
      "indicator": "PCR",
      "reading": "0.90 (15-Dec weekly, all strikes)",
      "points": 6,
      "max": 6,
      "tag": "Bullish"
    },
    {
      "pillar": "C",
      "indicator": "MMI",
      "reading": "42.3 · fear zone (Tickertape)",
      "points": 6,
      "max": 6,
      "tag": "Bullish"
    },
    {
      "pillar": "D",
      "indicator": "Crude Oil",
      "reading": "Brent ~$90.8 on 8 Dec · about −4.8% over 5 sessions",
      "points": 6,
      "max": 6,
      "tag": "Bullish"
    },
    {
      "pillar": "D",
      "indicator": "DXY / US 10Y / INR",
      "reading": "DXY ~104.7 near 21-month high · US10Y ~5.02% rising · USD/INR ~92.7–93.0 flat",
      "points": 4,
      "max": 8,
      "tag": "Neutral"
    },
    {
      "pillar": "D",
      "indicator": "Event Calendar",
      "reading": "US CPI 19:00 IST 10 Dec (FOMC decision just passed)",
      "points": 0,
      "max": 6,
      "tag": "Bearish"
    }
  ],
  "sectors": [],
  "picks": [],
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
    }
  ]
};
