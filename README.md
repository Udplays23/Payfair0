# PayFair - Fair Wages Platform

A comprehensive wage management platform for Nepali laborers and employers, featuring instant payments, transparent wage tracking, and job management.

## Features

### For Workers
- Browse and accept available jobs in their trade
- Clock in/out for time tracking
- View real-time earnings and payment history
- See standard wage rates for their trade and location
- Instant payment processing

### For Employers
- Post job listings with specific trade requirements
- View and manage active jobs
- Track workers assigned to jobs
- Process payments for completed work
- View payment history and spending analytics

## Getting Started

1. Make sure you have your Supabase credentials configured in the `.env` file:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Database Schema

The app uses the following tables:
- `profiles` - User profiles for both workers and employers
- `jobs` - Job postings and assignments
- `time_entries` - Clock in/out records for workers
- `payments` - Payment transactions
- `wage_rates` - Standard wage rates by trade and location

All tables include Row Level Security policies to protect user data.

## Tech Stack

- React + TypeScript
- Tailwind CSS
- Supabase (Database, Authentication)
- Vite
- Lucide React (Icons)

## Usage

1. Create an account as either a Worker or Employer
2. Workers can browse jobs, accept them, and track their time
3. Employers can post jobs and process payments for completed work
4. All payments and time entries are tracked with full transparency
