# Supabase Account Migration Guide

## Overview
This guide helps you migrate the SDMPL Cricket Tournament Registration system to a new Supabase project.

## Step 1: Get Your New Supabase Credentials

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Create a new project or select your new Supabase project
3. Navigate to **Settings → API**
4. Copy the following:
   - **Project URL** (Format: `https://your-project-id.supabase.co`)
   - **anon public key** (under "Project API keys")
   - **service_role key** (under "Project API keys" - scroll down, marked as SECRET)

## Step 2: Update Environment Variables

Add these to your Vercel project's environment variables (or `.env.local` for local development):

\`\`\`
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
\`\`\`

## Step 3: Create the Registrations Table

1. Go to your new Supabase project dashboard
2. Click on **SQL Editor**
3. Click **New Query**
4. Copy and paste the contents of `scripts/migration-new-supabase.sql`
5. Click **Run** to execute the migration
6. Verify the `registrations` table appears in the **Tables** section

## Step 4: Set Up Supabase Authentication (for Admin Panel)

1. In Supabase, go to **Authentication → Providers**
2. Ensure **Email** provider is enabled
3. Go to **Authentication → Users**
4. Click **Add user** to create an admin account:
   - Email: your-admin-email@example.com
   - Password: strong-password
5. Note this email/password for admin login

## Step 5: Verify Everything Works

### Test Registration Form:
1. Visit `/register` page
2. Fill out the form and submit
3. Check Supabase: go to **Tables → registrations** and verify the new entry appears

### Test Admin Dashboard:
1. Visit `/admin/login`
2. Enter the admin email/password you created
3. You should see the dashboard with stats
4. Click "Payments & Registrations" to view all registrations

## Step 6: Razorpay Configuration (if not already set)

Add these to your environment variables:

\`\`\`
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id
\`\`\`

Get these from [Razorpay Dashboard](https://dashboard.razorpay.com) → Settings → API Keys

## Files That Use Supabase

- `lib/supabase.ts` - Server-side client with service role key
- `lib/supabase-server.ts` - Server-side client with anon key for auth
- `lib/supabase/middleware.ts` - Middleware for session management
- `app/api/save-registration/route.ts` - Saves registrations to database
- `app/admin/dashboard/page.tsx` - Displays registration stats
- `app/admin/payments/page.tsx` - Shows all registrations
- `middleware.ts` - Protects admin routes

All these files automatically use the environment variables you set. No code changes needed!

## Troubleshooting

### "Invalid supabaseUrl" Error
- Check that `NEXT_PUBLIC_SUPABASE_URL` is a complete URL: `https://your-id.supabase.co`
- Ensure it includes `https://` at the beginning

### Admin Login Not Working
- Verify the admin user exists in Supabase **Authentication → Users**
- Check that `NEXT_PUBLIC_SUPABASE_ANON_KEY` is set correctly

### Registrations Not Saving
- Verify the `registrations` table exists in Supabase **Tables**
- Check that RLS policies are enabled (should be from the migration script)
- View API logs at `/api/save-registration` for error details

### Stats Not Showing on Admin Dashboard
- Ensure you're logged in as an admin
- Check browser console for any errors
- Verify the Supabase credentials are correct
