# SDMPL Admin & Payment Portal

## Overview
SDMPL is a Next.js-based web application designed for managing admin operations and payment workflows. It features a robust admin dashboard, user registration, UPI management, payment verification, and screenshot uploads, all integrated with Supabase for backend services.

## Features
- **Admin Dashboard**: Centralized control for admin users, including login, logout, and management screens.
- **UPI Management**: Add, update, and delete UPI records.
- **Payment Screenshots**: Upload and review payment screenshots for verification.
- **Payment Status**: Check, update, and verify payment statuses.
- **User Registration**: Register new users and save registration details.
- **Supabase Integration**: Secure authentication and data storage.

## Project Structure
```
components.json
middleware.ts
next-env.d.ts
next.config.mjs
package.json
pnpm-lock.yaml
postcss.config.mjs
tsconfig.json
app/
  globals.css
  layout.tsx
  page.tsx
  admin/
    layout.tsx
    dashboard/
      page.tsx
    login/
      layout.tsx
      page.tsx
    manage-upi/
      page.tsx
    payment-screenshots/
      page.tsx
    payments/
      loading.tsx
      page.tsx
    update-status/
      page.tsx
  api/
    admin/
      add-utr/
        route.ts
      admin-utrs/
        route.ts
      delete-utr/
        route.ts
      status-list/
        route.ts
    check-status/
      route.ts
    get-settings/
      route.ts
    save-registration/
      route.ts
    upi/
      route.ts
      [id]/
        route.ts
    upload-image/
      route.ts
    upload-screenshot/
      route.ts
    verify-payment/
      route.ts
  check-status/
    page.tsx
  register/
    page.tsx
  success/
    loading.tsx
    page.tsx
components/
  admin-logout.tsx
  footer.tsx
  navbar.tsx
  theme-provider.tsx
  ui/
    button.tsx
    card.tsx
    input.tsx
    label.tsx
    select.tsx
lib/
  supabase-client.ts
  supabase-server.ts
  supabase.ts
  utils.ts
  supabase/
    middleware.ts
public/
styles/
  globals.css
```

## Installation
1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd SDMPL
   ```
2. **Install dependencies:**
   ```bash
   pnpm install
   ```
3. **Configure environment variables:**
   - Create a `.env.local` file in the root directory.
   - Add Supabase credentials and other required secrets:
     ```env
     NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
     NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
     SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
     ```

## Usage
- **Development:**
  ```bash
  pnpm dev
  ```
- **Build:**
  ```bash
  pnpm build
  ```
- **Start Production:**
  ```bash
  pnpm start
  ```

## Folder Details
- **app/**: Main application pages and API routes.
- **components/**: Reusable UI and layout components.
- **lib/**: Supabase client/server utilities and helper functions.
- **public/**: Static assets.
- **styles/**: Global CSS files.

## API Endpoints
- `/api/admin/add-utr/` - Add UTR records
- `/api/admin/admin-utrs/` - List UTRs
- `/api/admin/delete-utr/` - Delete UTR
- `/api/admin/status-list/` - Get status list
- `/api/check-status/` - Check payment status
- `/api/get-settings/` - Get app settings
- `/api/save-registration/` - Save user registration
- `/api/upi/` - Manage UPI
- `/api/upload-image/` - Upload images
- `/api/upload-screenshot/` - Upload payment screenshots
- `/api/verify-payment/` - Verify payments

## Technologies Used
- **Next.js**: React framework for SSR and SSG
- **TypeScript**: Type safety
- **Supabase**: Backend as a service
- **PNPM**: Fast package manager
- **PostCSS**: CSS processing

## Contributing
1. Fork the repository.
2. Create a new branch (`git checkout -b feature/your-feature`).
3. Commit your changes.
4. Push to the branch.
5. Create a pull request.

## License
This project is licensed under the MIT License.

## Contact
For support or inquiries, contact the project maintainer.
