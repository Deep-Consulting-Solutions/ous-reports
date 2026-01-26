# OUS Reports Dashboard

Business Intelligence reports for On-Site Utility Services Energy-as-a-Service operations.

## Overview

This dashboard provides 5 critical reports addressing key reporting gaps in OUS operations:

1. **Project Profitability** - Track upfront margins and lifetime value across all projects
2. **Revenue Forecasting** - Model 2-20 year residual revenue streams  
3. **Cash Flow Forecasting** - Predict capital needs and investor payment timing
4. **Sales Pipeline Quality** - Weighted pipeline value and conversion analysis
5. **Project Status & Execution** - Real-time operational tracking and issue management

## Features

- **Interactive Visualizations:** Charts, graphs, and tables using Recharts
- **Drill-Down Capabilities:** Click any metric to see detailed analysis
- **Realistic Mock Data:** Based on actual OUS 2025 performance data
- **Responsive Design:** Works on desktop and tablet
- **Demo-Ready:** Complete with sample data and walkthrough guide

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) to see the reports.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Mantine 8 (UI Components)
- Tailwind CSS 4
- Zustand (State Management)
- Recharts (Data Visualization)

## Demo Guide

See [DEMO-GUIDE.md](./DEMO-GUIDE.md) for a complete walkthrough of each report and key insights to highlight.

## Project Structure

```
app/
├── reports/
│   ├── profitability/     # Report 1: Project margins
│   ├── revenue-forecast/  # Report 2: Recurring revenue
│   ├── cash-flow/         # Report 3: Capital management
│   ├── pipeline/          # Report 4: Sales quality
│   └── projects/          # Report 5: Operational tracking
components/
├── layout/                # Sidebar, headers
└── reports/               # KPI cards, filters, drill-downs
stores/                    # Zustand state stores with mock data
types/                     # TypeScript type definitions
```

## License

Proprietary - Deep Consulting Solutions
