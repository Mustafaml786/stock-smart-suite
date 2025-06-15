
# Stock Smart Suite

A modern inventory and stock management web application built with React, TypeScript, Tailwind CSS, shadcn/ui, and Vite. Easily manage inventory items, custom categories, stock levels, customers, vendors, invoices, and quotations with a user-friendly interface.

## Features

- 📦 Items: Add, edit, categorize, and organize your products.
- 🏷️ Custom Categories: Create your own categories for better organization.
- 🏪 Stock Tracking: Manage and monitor real-time stock levels.
- 📑 Invoices & Quotations: Create and manage invoices and quotations.
- 👥 Customers & Vendors: Track contacts and transaction histories.
- ⚙️ Settings: Update your profile, notifications, preferences, and security settings.
- 🔐 Authentication & Secure Data

---

## Tech Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) for blazing-fast development
- [Tailwind CSS](https://tailwindcss.com/) & [shadcn/ui](https://ui.shadcn.com/) for beautiful, responsive UI
- [TanStack React Query](https://tanstack.com/query/latest) for data synchronization
- [Supabase](https://supabase.com/) (recommended) for PostgreSQL backend & authentication
- [Lucide Icons](https://lucide.dev/) for crisp icons

---

## Getting Started

### 1. Clone the Project

```bash
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

### 4. Set up the Database (Recommended: Supabase)

1. Create a free [Supabase](https://supabase.com/) project.
2. In Supabase, create a table named `items` with columns like `id`, `name`, `category`, `unitOfMeasure`, `quantity`, etc.
3. Go to Lovable and connect your project to Supabase (use the green "Supabase" button in the top right).
4. Add your Supabase project URL and anon/public key to your environment (Lovable or locally as `.env`):

    ```
    VITE_SUPABASE_URL=your-supabase-url
    VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
    ```

5. Update the frontend to use Supabase for CRUD operations if not already done.

See [Supabase Setup Docs](https://docs.lovable.dev/integrations/supabase/) for details.

---

## Folder Structure

```
src/
  components/ # UI and form components
  hooks/      # Custom React hooks
  pages/      # Main app pages like Items, Dashboard, Settings, etc.
  App.tsx     # Main app entrypoint
  main.tsx    # Vite entrypoint
public/
  favicon.ico
  placeholder.svg
```

---

## Deployment

Easily deploy on Lovable. You can also export to GitHub and deploy to Vercel, Netlify, or your own infrastructure.

---

## Community & Support

- [Lovable Documentation](https://docs.lovable.dev/)
- [Supabase Docs](https://supabase.com/docs)
- [Ask Questions on Discord](https://discord.gg/ZtQUyGMtTm)

---

## License

This project is open source and free to use.

