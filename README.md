# SDMPL

A modern payment management platform with Supabase integration, secure authentication, and admin dashboard.

## Features
- Supabase authentication & data storage
- Admin dashboard for payment management
- UPI registration and status checking
- Screenshot uploads for payment verification
- Secure API endpoints

## Setup
1. Clone the repository
2. Install dependencies with `pnpm install`
3. Configure environment variables:
   - Create a `.env.local` file in the root directory.
   - Add Supabase credentials and other required secrets:
     ```env
     NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
     SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
     RAZORPAY_KEY_ID=<your-razorpay-key-id>
     RAZORPAY_KEY_SECRET=<your-razorpay-key-secret>
     ```
4. Run the development server with `pnpm dev`

## Screenshots
Add screenshots to `public/screenshots/` and reference them here:

![Admin Dashboard](public/screenshots/admin-dashboard.png)
![Payment Screenshot Upload](public/screenshots/payment-upload.png)

## License
This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

## Contributing
Contributions are welcome! Please open issues or pull requests for improvements.

## Security
- No secrets or credentials are committed.
- All sensitive values are managed via environment variables.
- Please report any security issues via GitHub Issues.
