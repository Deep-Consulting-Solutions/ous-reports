# OUS Reports Dashboard - Demo Guide

## Overview

This dashboard demonstrates 5 critical business intelligence reports for OUS Energy-as-a-Service operations. Each report addresses a specific reporting gap identified in the comprehensive business analysis.

---

## How to Navigate

1. **Start at:** `http://localhost:3000` - Landing page with all 5 reports
2. **Sidebar Navigation:** Click any report in the left sidebar to navigate
3. **Interactive Elements:** Click charts, tables, and KPI cards to see drill-down details
4. **Filters:** All filter controls are visual-only (cosmetic) for demo purposes

---

## Report 1: Project Profitability Dashboard

**Route:** `/reports/profitability`

### Key Insights to Highlight:

1. **Top KPI Cards show:**
   - 8 projects completed YTD
   - $1.4M total upfront margin (avg 26.3%)
   - $3.9M lifetime value including maintenance
   - $685K average project size

2. **Main Bar Chart:**
   - Shows project-level profitability breakdown
   - Green sections = OUS margins and lifetime value
   - Gray sections = equipment and installation costs
   - **Try this:** Click on "Gordon" bar to see detailed drill-down

3. **Drill-Down Example (Gordon Food):**
   - Shows complete financial breakdown
   - Equipment: $485K, Installation: $158K
   - Upfront margin: $187K (29.1%)
   - Maintenance value over 7 years: $88K net
   - Total lifetime value: $275K
   - Timeline from contract to payment: 58 days

4. **Technology Mix Pie Chart:**
   - HVAC dominates at 45% of revenue
   - Lighting 30%, Refrigeration 15%, Power Opt 10%

5. **Margin Trend Line Chart:**
   - Shows improvement from 22% (Q1) to 28% (Q4 2025)
   - Demonstrates increasing profitability

### Business Problem Solved:
Replaces "15-year-old Excel templates with no centralized tracking" - now can instantly see which technologies and channels deliver best margins.

---

## Report 2: Residual Revenue Forecasting

**Route:** `/reports/revenue-forecast`

### Key Insights:

1. **KPI Cards:**
   - Current MRR: $47,800/month
   - ARR: $573,600/year
   - 12 active projects generating maintenance revenue
   - $4.2M total contracted lifetime value

2. **24-Month Projection Chart:**
   - Shows guaranteed revenue from existing contracts (dark blue)
   - High probability pipeline additions (medium blue)
   - Potential pipeline (light blue)
   - Growth trajectory visible over time

3. **Service Term Remaining Chart:**
   - Shows revenue distribution by years remaining
   - **Try this:** Click "0-2 years" bar to see expiring contracts

4. **Drill-Down Example (0-2 Years):**
   - 3 projects ending in next 24 months
   - $10,450/month in revenue at risk
   - Each contract shows renewal probability and recommended actions
   - XYZ Warehouse flagged "At Risk" - customer budget constraints
   - Standard Aero shows "Expansion Opportunity" - 2 additional buildings

5. **Impact Analysis:**
   - Need $875K in new projects to replace expiring revenue
   - Proactive renewal planning needed

### Business Problem Solved:
Fritz's explicit pain point: "we have no way of modeling and tracking" 2-20 year residual revenue. Now can forecast cash needs for hiring and expansion.

---

## Report 3: Cash Flow Forecasting

**Route:** `/reports/cash-flow`

### Key Insights:

1. **KPI Cards:**
   - Current cash: $289K
   - Capital deployed (not recovered): $387K
   - **Try this:** Click "Capital Deployed" card for drill-down
   - Expected inflows (30d): $542K
   - Net position projected: $444K

2. **Waterfall Chart:**
   - Shows cash flow components over 90 days
   - Green bars = Inflows (advances, payments, maintenance)
   - Red bars = Outflows (contractors, equipment, operating)
   - Ending position clearly visible

3. **Drill-Down Example (Capital Deployed):**
   - 3 projects with outstanding capital
   - Intel Phase 2: $187K awaiting 50% advance
   - Standard Aero: $98K in progress
   - Gordon Food: $101K awaiting final payment (includes $320K profit!)
   
4. **Investor Payment History:**
   - ABC Capital fastest (avg 6 days)
   - XYZ Funding slowest (avg 18 days)
   - Average capital turnover: 47 days
   - Return on deployed capital: 186%!

### Business Problem Solved:
"Non-existent today, but essential for $5M-$100M opportunities" - now can predict when capital is needed and when it will be recovered.

---

## Report 4: Sales Pipeline Quality

**Route:** `/reports/pipeline`

### Key Insights:

1. **KPI Cards:**
   - Gross pipeline: $2.4M
   - Weighted pipeline: $876K (36% probability-adjusted) - much more realistic!
   - 23 opportunities
   - $106K average deal size

2. **Pipeline Funnel:**
   - Shows conversion rates at each stage
   - Weighted value shows "real" pipeline vs. inflated numbers
   - Reveals conversion bottleneck: only 8% proposal→MOU conversion

3. **Margin Profile Pie:**
   - 40% High margin deals (25-35%)
   - 45% Medium margin (15-24%)
   - 15% Low margin (5-14%)
   - Quality focus, not just volume

4. **Scatter Plot:**
   - Deal size vs. days in stage
   - **Try this:** Click the chart to see stuck deals

5. **Drill-Down Example (Stuck Deals):**
   - 4 deals requiring attention
   - ABC Data Center: 67 days stuck, CFO concerned about interest rates
   - XYZ Manufacturing: $1.2M mega deal, wants performance guarantees
   - Each has specific recommended action
   - Pipeline Health Score: 72/100 (Good)

### Business Problem Solved:
Current forecast "grossly overestimated and mostly incorrect" - weighted pipeline gives realistic view of likely closures.

---

## Report 5: Project Status & Execution (OPERATIONAL)

**Route:** `/reports/projects`

### Key Insights:

1. **Status KPIs:**
   - 11 active projects
   - 64% on schedule
   - 27% delayed (needs attention!)
   - 9% blocked (critical issues)

2. **Interactive Project Table:**
   - Color-coded rows (green/yellow/red/gray)
   - Shows who's managing what
   - Days in stage visible
   - Next milestone and dates
   - **Try this:** Click "Intel Phase 2" row (red/delayed)
   - **Quick filter:** Use "Show Delayed/Blocked Only" button

3. **Drill-Down Example (Intel Phase 2):**
   - Status: DELAYED (equipment delivery 7 days overdue)
   - Root cause: Cree Lighting supply chain delay on driver components
   - Impact: $392K payment delayed by 2 weeks
   - Action items: 2 complete, 3 pending with due dates
   - Contractor info: Midwest Electrical (backup crew available)
   - Equipment tracking: PO-2026-0047, revised delivery Jan 29
   - Customer satisfaction: Still good (Jennifer Lee happy with updates)
   - Escalation: Medium priority, no executive attention needed

4. **Charts:**
   - Donut: Projects by health status
   - Bar: Projects by PM (David has most, capacity planning)

### Business Problem Solved:
David manages all projects via "scattered email and SMS" - now Fritz can see project status instantly without asking David.

---

## Demo Flow

### Recommended Demo Sequence:

1. **Start at Landing Page** - Show all 5 report cards
2. **Report 5 (Projects)** - Most immediately actionable
   - Click "Show Delayed/Blocked Only" button
   - Click Intel Phase 2 row → See detailed delay information
   - Point out action items with owners and due dates
   
3. **Report 1 (Profitability)** - Most visually compelling
   - Show $1.4M margin across 8 projects
   - Click Gordon Food bar → See $275K lifetime value breakdown
   - Highlight margin trend: improving from 22% to 28%
   
4. **Report 2 (Revenue Forecast)** - Strategic planning value
   - Show $4.2M contracted lifetime value
   - Click "0-2 years" bar → See renewal opportunities
   - XYZ Warehouse "at risk" - needs meeting within 30 days
   
5. **Report 3 (Cash Flow)** - Financial management
   - Click "Capital Deployed" KPI → See $387K outstanding
   - Show Gordon Food awaiting final payment ($320K profit coming!)
   - Investor comparison: ABC Capital 6 days vs XYZ 18 days
   
6. **Report 4 (Pipeline)** - Sales management
   - Compare gross ($2.4M) vs. weighted ($876K) - reality check!
   - Click scatter plot → See 4 stuck deals with specific actions
   - XYZ Manufacturing: $1.2M mega deal needs Fritz's attention

---

## Key Demo Talking Points

### Pain Points Addressed:

1. **"Grossly overestimated and mostly incorrect" sales forecast**
   → Pipeline report shows probability-weighted values

2. **"No way of modeling 2-20 year residual revenue"**
   → Revenue Forecast report shows all contracted lifetime value

3. **"15-year-old Excel templates" for project tracking**
   → Profitability dashboard centralizes all project financials

4. **David's project status in "scattered email/SMS"**
   → Project Status dashboard gives Fritz instant visibility

5. **No cash flow visibility for capital deployment**
   → Cash Flow report shows exactly what's deployed and when it returns

### Data Realism:

All numbers based on actual OUS 2025 performance:
- $1.8M revenue (up 62% YoY)
- $303K net income
- 24-28% typical margins
- $47K current MRR
- Real project names (Gordon Food, Intel, Standard Aero)

---

## Testing the Dashboard

1. **Start the dev server:**
   ```bash
   cd /Users/eve/Downloads/ous-reports
   npm run dev
   ```
   Open http://localhost:3000

2. **Click through each report** - all should load without errors

3. **Try interactive features:**
   - Click bars in Profitability chart
   - Click KPI cards in Cash Flow
   - Click table rows in Project Status
   - Click bars in Revenue Forecast
   - Click scatter plot in Pipeline

4. **Test filters** - They don't actually filter data, but UI responds correctly

---

## Next Steps for Production

To make this production-ready, you would:

1. **Connect to real data sources:**
   - QuickBooks API for financial data
   - Sugar CRM for pipeline/opportunities
   - Phoenix Database for contracts
   - Mike's Excel models for project details

2. **Make filters functional:**
   - Wire up filter logic to actually filter data
   - Add date range calculations
   - Implement search functionality

3. **Add authentication:**
   - Role-based access (Fritz sees all, PMs see their projects only)
   - Secure login

4. **Real-time updates:**
   - WebSocket connections for live data
   - Refresh intervals
   - Notification system for alerts

5. **Export capabilities:**
   - PDF generation for reports
   - Excel exports for tables
   - Email delivery

---

## File Locations

The complete app is at: `/Users/eve/Downloads/ous-reports`

Key files:
- Stores: `/stores/*.ts` - All mock data
- Reports: `/app/reports/*/page.tsx` - Each report page
- Drill-downs: `/components/reports/*/` - Detail panels
- Layout: `/components/layout/` - Sidebar and headers
