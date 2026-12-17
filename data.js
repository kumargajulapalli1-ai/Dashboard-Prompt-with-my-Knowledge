// Updated by the daily trade-gate run. Loaded by index.html.
window.TRADE_GATE_DATA = {
  "today": {
    "date": "Fri, 18-Dec-2026",
    "score": 67,
    "verdict": "TRADE",
    "justification": "Score 67/100 narrowly clears the 65 gate on low VIX (14.16), Brent still below last week's level and a clear event calendar; Nifty has slipped below its 20-DMA, PCR is weak at 0.68 and FII index-futures longs have fallen to 24.1%.",
    "nifty_spot": 25660,
    "nifty_support": 25500,
    "nifty_resistance": 26000,
    "nifty_20dma": 25783,
    "nifty_50dma": 24489,
    "nifty_200dma": 24009,
    "event_warning": "No gate event found for Fri 18 Dec (next Nifty expiry Tue 22 Dec). Scored the evening before: the Bank of Japan decision, tonight's Wall Street close and any overnight shock are NOT reflected. GIFT Nifty was about 25,702 (+0.06%) at 16:42 IST on 17 Dec. Re-check global cues before the open.",
    "data_notes": "RAN LATE: the 17-Dec 08:40 run started at 19:17 IST, after the close, so it covers the next session (18 Dec) and no gate was scored for 17 Dec. Uses 17-Dec closing data; overnight moves are missing. Kite: official Nifty close 25,660.25, VIX 14.16, DMAs from daily closes, 22-Dec weekly chain (all 118 strikes): PCR 0.68, CE wall 26,000, PE support 25,500. JUDGEMENT CALL: FII/DII scored 12 because index-futures long % fell (25.9% on 15 Dec to 24.1%) although cash flows were positive; scoring 25 would give 80, still TRADE. The 24.1% is the 16-Dec position (Niftytrader; its net short matches Quantsapp's 16-Dec figure); 17-Dec participant data was not out. FII/DII cash: Quantsapp, Niftytrader. A/D: HDFC Sky. MMI: Tickertape. Brent: about $87.57 intraday on 17 Dec (PTI) vs $90.18 settle on 10 Dec. DXY: FXStreet 106.20 intraday vs 105.76; PTI showed 105.97. US10Y: Trading Economics. Rupee: PTI. Daily bars for ANTHEM, HYUNDAI, TMCV, VAML and ENRIN built from 30-minute candles. Pharma P/E 49.6 vs 5-year median 33.7 (rich, kept on strength); auto above its long-term average by more than 1 SD; realty P/E unavailable. Realty breadth rests on one stock (DLF). Exclusions: ASM/GSM lists of 16 Dec checked; 18-Dec F&O ban list and board meetings unchecked; top-10 results calendar not confirmed. User's computer folder not connected.",
    "updated_at": "17-Dec-2026 19:30 IST (Scheduled 08:40 IST, ran late)"
  },
  "indicators": [
    {"pillar": "A", "indicator": "Nifty Structure", "reading": "25,660 (17-Dec) · below 20D 25,783, above 50D 24,489 (200D 24,009) · CE wall 26,000 (+1.3%) · PE support 25,500", "points": 10, "max": 20, "tag": "Neutral"},
    {"pillar": "A", "indicator": "India VIX", "reading": "14.16 (17-Dec) · -2.9% on the day · below 15", "points": 15, "max": 15, "tag": "Bullish"},
    {"pillar": "B", "indicator": "FII/DII Flows & Futures", "reading": "FII +₹1,473 cr (17 Dec), 5-day +₹5,823 cr · DII +₹1,350 cr · FII index-futures long 24.1% (16 Dec), down from 25.9%", "points": 12, "max": 25, "tag": "Neutral"},
    {"pillar": "C", "indicator": "Advance-Decline", "reading": "NSE 2,076 up / 2,139 down (0.97) · Nifty -0.03%", "points": 4, "max": 8, "tag": "Neutral"},
    {"pillar": "C", "indicator": "PCR", "reading": "0.68 (22-Dec weekly, all 118 strikes, 17-Dec OI) · below 0.8, contrarian bounce zone", "points": 4, "max": 6, "tag": "Neutral"},
    {"pillar": "C", "indicator": "MMI", "reading": "51.84 · greed zone (Tickertape)", "points": 6, "max": 6, "tag": "Bullish"},
    {"pillar": "D", "indicator": "Crude Oil", "reading": "Brent ~$87.57 (17 Dec, intraday) vs $90.18 settle on 10 Dec · -2.9% over 5 sessions, but up about 5% in two days on tanker attacks", "points": 6, "max": 6, "tag": "Bullish"},
    {"pillar": "D", "indicator": "DXY / US 10Y / INR", "reading": "DXY ~106.20 vs 105.76, +0.4% over 5 sessions · US10Y 4.95% vs 4.92% · USD/INR 92.28 vs 92.75 (rupee +0.5%)", "points": 4, "max": 8, "tag": "Neutral"},
    {"pillar": "D", "indicator": "Event Calendar", "reading": "Clear: no RBI, CPI, FOMC, Budget or Nifty expiry in 24h (next expiry 22 Dec) · BoJ decision due, not a gate event", "points": 6, "max": 6, "tag": "Bullish"}
  ],
  "sectors": [
    {"sector": "NIFTY PHARMA", "rel_1d": 1.4, "rel_1w": 3.44, "rel_1m": 9.84, "rel_1y": 38.41, "breadth_pct": 100, "phase": "Leading", "selected": true},
    {"sector": "NIFTY REALTY", "rel_1d": -0.25, "rel_1w": 1.41, "rel_1m": 1.14, "rel_1y": 8.31, "breadth_pct": 100, "phase": "Leading", "selected": true},
    {"sector": "NIFTY AUTO", "rel_1d": -0.34, "rel_1w": 0.94, "rel_1m": 1.33, "rel_1y": 3.7, "breadth_pct": 60, "phase": "Leading", "selected": true},
    {"sector": "NIFTY INFRA", "rel_1d": 0.25, "rel_1w": 0.49, "rel_1m": -3.47, "rel_1y": -0.77, "breadth_pct": 61.1, "phase": "Improving", "selected": false},
    {"sector": "NIFTY FMCG", "rel_1d": 0.38, "rel_1w": -0.08, "rel_1m": 1.6, "rel_1y": -8.81, "breadth_pct": 100, "phase": "Weakening", "selected": false},
    {"sector": "NIFTY BANK", "rel_1d": 0.54, "rel_1w": -0.22, "rel_1m": 1.02, "rel_1y": 8.54, "breadth_pct": 100, "phase": "Weakening", "selected": false},
    {"sector": "NIFTY ENERGY", "rel_1d": 0.8, "rel_1w": -0.54, "rel_1m": -3.02, "rel_1y": 5.51, "breadth_pct": 33.3, "phase": "Lagging", "selected": false},
    {"sector": "NIFTY METAL", "rel_1d": -0.46, "rel_1w": -1.08, "rel_1m": -8.57, "rel_1y": 11.49, "breadth_pct": 37.5, "phase": "Lagging", "selected": false},
    {"sector": "NIFTY PSU BANK", "rel_1d": 0.6, "rel_1w": -4.93, "rel_1m": -3.2, "rel_1y": 14.05, "breadth_pct": 80, "phase": "Lagging", "selected": false},
    {"sector": "NIFTY IT", "rel_1d": -2.07, "rel_1w": -6.25, "rel_1m": 0.83, "rel_1y": -14.23, "breadth_pct": 50, "phase": "Weakening", "selected": false}
  ],
  "picks": [],
  "history": [
    {"date": "2026-12-10", "score": 47, "verdict": "NO TRADE", "nifty_close": 25963, "points": {"structure": 10, "vix": 15, "fii_dii": 0, "ad": 0, "pcr": 6, "mmi": 6, "crude": 6, "dxy_inr": 4, "events": 0}, "picks": 0, "reason": "US CPI tonight; FII sold ₹10,230 cr with ~24% index-futures longs; narrow breadth.", "run": "Manual 09:40 IST"},
    {"date": "2026-12-11", "score": 73, "verdict": "TRADE", "nifty_close": 25719, "points": {"structure": 20, "vix": 15, "fii_dii": 12, "ad": 0, "pcr": 4, "mmi": 6, "crude": 6, "dxy_inr": 4, "events": 6}, "picks": 1, "reason": "Gate cleared (73) on structure, low VIX and easing crude; weak breadth and no setup passed the RVOL screen.", "run": "Scheduled 09:06 IST"},
    {"date": "2026-12-14", "score": 65, "verdict": "TRADE", "nifty_close": 25922, "points": {"structure": 20, "vix": 15, "fii_dii": 12, "ad": 0, "pcr": 2, "mmi": 6, "crude": 6, "dxy_inr": 4, "events": 0}, "picks": 0, "reason": "Gate cleared at exactly 65 on structure, low VIX and falling crude; narrow breadth, PCR 1.23 and India CPI today hold it back.", "run": "Scheduled 08:40 IST"},
    {"date": "2026-12-15", "score": 57, "verdict": "NO TRADE", "nifty_close": 25932, "points": {"structure": 10, "vix": 15, "fii_dii": 12, "ad": 0, "pcr": 4, "mmi": 6, "crude": 6, "dxy_inr": 4, "events": 0}, "picks": 0, "reason": "Below the gate: pinned under the 26,000 call wall on expiry day, weak breadth (A/D 0.63), FII index-futures longs slipped to 26.2%.", "run": "Scheduled 08:40 IST"},
    {"date": "2026-12-16", "score": 69, "verdict": "TRADE", "nifty_close": 25901, "points": {"structure": 10, "vix": 15, "fii_dii": 12, "ad": 4, "pcr": 6, "mmi": 6, "crude": 6, "dxy_inr": 4, "events": 6}, "picks": 0, "reason": "Gate cleared at 69 on low VIX, healthy PCR, falling crude and a clear calendar; Nifty still pinned under the 26,000 call wall.", "run": "Scheduled 08:40 IST"},
    {"date": "2026-12-18", "score": 67, "verdict": "TRADE", "nifty_close": 25660, "points": {"structure": 10, "vix": 15, "fii_dii": 12, "ad": 4, "pcr": 4, "mmi": 6, "crude": 6, "dxy_inr": 4, "events": 6}, "picks": 0, "reason": "Gate cleared narrowly at 67 on low VIX, easier crude and a clear calendar; Nifty is below its 20-DMA and PCR is weak.", "run": "Scheduled 08:40 IST (ran late, 17-Dec 19:17)"}
  ],
  "tracker": [
    {"date": "2026-12-10", "score": 47, "verdict": "NO TRADE", "ticker": "-", "sector": "-", "setup": "-", "entry": null, "stop_loss": null, "target": null, "rr": null, "status": "NO TRADE", "exit": null, "pnl_pct": null, "notes": "Below 65 gate: US CPI tonight, heavy FII selling with ~24% index-futures longs, narrow breadth. Manual run 09:40 IST.", "qty": null},
    {"date": "2026-12-11", "score": 73, "verdict": "TRADE", "ticker": "-", "sector": "-", "setup": "-", "entry": null, "stop_loss": null, "target": null, "rr": null, "status": "NO TRADE", "exit": null, "pnl_pct": null, "notes": "Score 73 clears the gate, but no qualifying setups: every screened NIFTY 100 stock in IT, PSU Bank, Bank and Pharma failed RVOL >= 1.5. Scheduled 09:06 IST.", "qty": null},
    {"date": "2026-12-11", "score": 73, "verdict": "TRADE", "ticker": "AXISBANK", "sector": "NIFTY BANK", "setup": "Positional (3 PM): 10-day high breakout, close near high", "entry": 1464.5, "stop_loss": 1405.4, "target": 1582.7, "rr": "1:2.0", "status": "OPEN", "exit": null, "pnl_pct": null, "notes": "3 PM scan 15:00 IST, futures long buildup; exit by 10th session. Qty 33.", "qty": 33},
    {"date": "2026-12-14", "score": 65, "verdict": "TRADE", "ticker": "-", "sector": "-", "setup": "-", "entry": null, "stop_loss": null, "target": null, "rr": null, "status": "NO TRADE", "exit": null, "pnl_pct": null, "notes": "No watchlist stock confirmed at 9:45.", "qty": null},
    {"date": "2026-12-15", "score": 57, "verdict": "NO TRADE", "ticker": "-", "sector": "-", "setup": "-", "entry": null, "stop_loss": null, "target": null, "rr": null, "status": "NO TRADE", "exit": null, "pnl_pct": null, "notes": "Score 57/100 is below the 65 gate: Nifty is pinned just under the 26,000 call wall on expiry day, breadth was weak (A/D 0.63), and FIIs cut index-futures longs even as they bought cash.", "qty": null}
  ],
  "settings": {"capital": 200000, "risk_pct": 0.01, "risk_per_trade": 2000, "max_position_pct": 0.4, "max_overnight_pct": 0.3, "risk_state": "NORMAL"},
  "watchlist": [
    {"date": "2026-12-18", "sector": "NIFTY PHARMA", "ticker": "SUNPHARMA", "index": "NIFTY 100", "setup": "Breakout above 20-day high 2,095.2", "buy_above": 2097.3, "stop_loss": 2027.5, "target": 2236.9, "rr": 2.0, "atr": 46.5, "qty": 28, "capital": 58724, "rel_1m": 0.0, "rel_1w": 5.0, "status": "WATCH", "price_945": null, "rvol": null, "checked_at": null, "notes": "Rel 1M only just above zero (rounds to 0.0); 3.0 ATR above its 20-DMA, at the stretch limit. Not on the 16-Dec ASM/GSM lists; board-meeting and 18-Dec F&O ban exclusions unchecked."},
    {"date": "2026-12-18", "sector": "NIFTY PHARMA", "ticker": "LUPIN", "index": "MIDCAP 150", "setup": "Breakout above 20-day high 2,208", "buy_above": 2210.2, "stop_loss": 2135.1, "target": 2360.4, "rr": 2.0, "atr": 50.1, "qty": 26, "capital": 57465, "rel_1m": 2.0, "rel_1w": 1.8, "status": "WATCH", "price_945": null, "rvol": null, "checked_at": null, "notes": "Midcap; closed just under its 20-day high. Not on the 16-Dec ASM/GSM lists; board-meeting and 18-Dec F&O ban exclusions unchecked."},
    {"date": "2026-12-18", "sector": "NIFTY REALTY", "ticker": "DLF", "index": "NIFTY 100", "setup": "Breakout above 20-day high 816", "buy_above": 816.8, "stop_loss": 788.45, "target": 873.5, "rr": 2.0, "atr": 18.9, "qty": 70, "capital": 57176, "rel_1m": 3.1, "rel_1w": 1.2, "status": "WATCH", "price_945": null, "rvol": null, "checked_at": null, "notes": "Not on the 16-Dec ASM/GSM lists; board-meeting and 18-Dec F&O ban exclusions unchecked."},
    {"date": "2026-12-18", "sector": "NIFTY REALTY", "ticker": "PHOENIXLTD", "index": "MIDCAP 150", "setup": "Pullback to rising 20-DMA 2,272", "buy_above": 2322.3, "stop_loss": 2196.2, "target": 2564.7, "rr": 1.9, "atr": 84.1, "qty": 15, "capital": 34834, "rel_1m": 1.2, "rel_1w": 0.9, "status": "WATCH", "price_945": null, "rvol": null, "checked_at": null, "notes": "Midcap; target capped at the 20-day high 2,564.7. Not on the 16-Dec ASM/GSM lists; board-meeting and 18-Dec F&O ban exclusions unchecked."},
    {"date": "2026-12-18", "sector": "NIFTY AUTO", "ticker": "BOSCHLTD", "index": "NIFTY 100", "setup": "Breakout above 20-day high 58,900", "buy_above": 58958.9, "stop_loss": 56755, "target": 63366.7, "rr": 2.0, "atr": 1469.3, "qty": 0, "capital": 0, "rel_1m": 15.7, "rel_1w": 1.3, "status": "WATCH", "price_945": null, "rvol": null, "checked_at": null, "notes": "Too costly for capital: one share risks ₹2,204, above the ₹2,000 limit. Not on the 16-Dec ASM/GSM lists; board-meeting and 18-Dec F&O ban exclusions unchecked."},
    {"date": "2026-12-18", "sector": "NIFTY AUTO", "ticker": "EICHERMOT", "index": "NIFTY 100", "setup": "Breakout above 20-day high 8,525", "buy_above": 8533.5, "stop_loss": 8275, "target": 9050.5, "rr": 2.0, "atr": 172.3, "qty": 7, "capital": 59734, "rel_1m": 4.3, "rel_1w": 0.6, "status": "WATCH", "price_945": null, "rvol": null, "checked_at": null, "notes": "Not on the 16-Dec ASM/GSM lists; board-meeting and 18-Dec F&O ban exclusions unchecked."},
    {"date": "2026-12-18", "sector": "NIFTY AUTO", "ticker": "M&M", "index": "NIFTY 100", "setup": "Breakout above 20-day high 3,570", "buy_above": 3573.6, "stop_loss": 3448.1, "target": 3824.6, "rr": 2.0, "atr": 83.7, "qty": 15, "capital": 53604, "rel_1m": 0.3, "rel_1w": 1.8, "status": "WATCH", "price_945": null, "rvol": null, "checked_at": null, "notes": "Not on the 16-Dec ASM/GSM lists; board-meeting and 18-Dec F&O ban exclusions unchecked."}
  ],
  "positional": [
    {"date": "2026-12-17", "sector": null, "ticker": "-", "index": null, "entry": null, "stop_loss": null, "target": null, "upside_pct": null, "rr": null, "atr": null, "qty": null, "capital": null, "close_range_pct": null, "vol_vs_avg": null, "delivery_oi": null, "status": "SKIPPED", "scanned_at": "19:18", "notes": "Run started after 15:25; too late to enter before the close"}
  ]
};
