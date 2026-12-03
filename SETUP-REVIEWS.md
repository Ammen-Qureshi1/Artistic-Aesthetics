# Real reviews with Supabase (free)
1. Sign up at supabase.com, click New project (free plan), wait ~2 min.
2. Open SQL Editor → New query → paste everything from `supabase.sql` → Run.
3. Project Settings → API: copy the **Project URL** and the **anon public** key.
4. In the project root create `.env.local`:
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
5. Stop and restart `npm run dev`. Submit a test review.
6. Approve reviews: Supabase → Table Editor → reviews → tick `approved` (or delete spam). Only approved ones show publicly.
7. Vercel: Project → Settings → Environment Variables → add the same two variables → Deployments → Redeploy.
Notes: the anon key is meant to be public; the policies in `supabase.sql` only allow reading approved reviews and adding unapproved ones. Free projects pause after ~1 week of no activity (resume with one click), so open the dashboard before your pitch.
