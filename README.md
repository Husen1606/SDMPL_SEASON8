# 🚀 SDMPL — Admin & Payment Portal

A modern, secure payment management platform built with **Next.js + Supabase**, designed to manage registrations, UPI payments, verification workflows, and admin operations efficiently.

---

## 🌟 Overview

SDMPL is a full-stack admin and payment portal that enables:

- 🔐 Secure authentication via Supabase
- 📊 Admin dashboard for managing payment workflows
- 💳 UPI registration and tracking
- 📸 Payment screenshot uploads for verification
- ✅ Payment status verification & updates
- ⚙️ Secure server-side API endpoints

Built for streamlined payment handling with clear admin control and scalable backend integration.

---

## 🏗 Tech Stack

**Frontend**
- Next.js (App Router)
- TypeScript
- PostCSS
- PNPM

**Backend / Services**
- Supabase (Auth + Database)
- Secure API Routes (Next.js)
- Razorpay (Payment integration)

---

## 📁 Project Structure

```
app/
  admin/
    dashboard/
    login/
    manage-upi/
    payment-screenshots/
    payments/
    update-status/
  api/
    admin/
    check-status/
    save-registration/
    upi/
    upload-image/
    upload-screenshot/
    verify-payment/
  register/
  check-status/
  success/

components/
lib/
public/
styles/
```

---

## ✨ Core Features

### 🔑 Admin Dashboard
- Login / Logout
- View all registrations
- Manage UPI entries
- Verify uploaded payment screenshots
- Update payment statuses

### 💳 UPI & Payment Management
- Add / Update / Delete UPI records
- Track UTR entries
- Check payment status
- Verify payments securely

### 📸 Screenshot Verification
- Upload payment proof
- Review uploaded screenshots
- Approve or reject payments

### 🔒 Security
- Supabase authentication
- Environment variable-based secrets
- No hardcoded credentials
- Secure server-side API routes

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone <your-repo-url>
cd SDMPL
```

---

### 2️⃣ Install Dependencies

```bash
pnpm install
```

---

### 3️⃣ Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

⚠️ Never commit `.env.local` to GitHub.

---

### 4️⃣ Run Development Server

```bash
pnpm dev
```

App runs at:

```
http://localhost:3000
```

---

## 🛠 Available Scripts

```bash
pnpm dev      # Start development server
pnpm build    # Build for production
pnpm start    # Start production server
pnpm lint     # Run lint checks
```

---

## 📡 API Endpoints Overview

| Endpoint | Purpose |
|----------|----------|
| `/api/admin/add-utr` | Add UTR record |
| `/api/admin/admin-utrs` | List UTR records |
| `/api/admin/delete-utr` | Delete UTR |
| `/api/admin/status-list` | Get status list |
| `/api/check-status` | Check payment status |
| `/api/save-registration` | Save user registration |
| `/api/upi` | Manage UPI entries |
| `/api/upload-image` | Upload image |
| `/api/upload-screenshot` | Upload payment screenshot |
| `/api/verify-payment` | Verify payment |

---

## 📸 Screenshots

Place images inside:

```
public/screenshots/
```

Then reference like:

```markdown
![Admin Dashboard](public/screenshots/admin-dashboard.png)
![Payment Upload](public/screenshots/payment-upload.png)
```

---

## 🔐 Security Best Practices

- All secrets managed via environment variables
- `.env.local` excluded via `.gitignore`
- No API keys committed
- Service role keys used only server-side
- Proper role-based access control via Supabase

If any security issue is discovered, please open a GitHub issue responsibly.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch  
   ```bash
   git checkout -b feature/your-feature
   ```
3. Commit changes  
   ```bash
   git commit -m "Add your feature"
   ```
4. Push and create Pull Request

---

## 📜 License

This project is licensed under the **MIT License**.

---

## 📬 Contact

For support, improvements, or collaboration — open an issue or connect with the maintainer.

---

<div align="center">

Built with ❤️ using Next.js & Supabase

</div>
