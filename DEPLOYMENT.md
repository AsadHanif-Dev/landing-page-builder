# Deploying to Vercel

## Option 1: Deploy via Vercel Web Interface (Recommended)

### Step 1: Push to GitHub

1. Go to [GitHub](https://github.com) and create a new repository
2. Copy the repository URL
3. Run these commands in your terminal:

```bash
cd f:\Landing-page-builder
git remote add origin YOUR_GITHUB_REPO_URL
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [Vercel](https://vercel.com)
2. Sign up or log in (you can use your GitHub account)
3. Click "Add New..." → "Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

That's it! Vercel will:
- Build your project
- Deploy it to a production URL
- Set up automatic deployments for future git pushes

Your app will be live at: `https://your-project-name.vercel.app`

---

## Option 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

### Step 3: Deploy

```bash
cd f:\Landing-page-builder
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? (Select your account)
- Link to existing project? **N**
- What's your project's name? **landing-page-builder** (or your preferred name)
- In which directory is your code located? **./**
- Want to override settings? **N**

Vercel will build and deploy your app!

### Step 4: Deploy to Production

```bash
vercel --prod
```

---

## Configuration

The project is already configured for Vercel with:
- ✅ Next.js 16
- ✅ TypeScript
- ✅ Tailwind CSS
- ✅ Optimized build settings

No additional configuration needed!

---

## Environment Variables (If Needed)

If you add backend features later, you can set environment variables:

1. Go to your project on Vercel Dashboard
2. Navigate to Settings → Environment Variables
3. Add your variables
4. Redeploy

---

## Custom Domain (Optional)

After deployment:
1. Go to your project on Vercel Dashboard
2. Navigate to Settings → Domains
3. Add your custom domain
4. Follow DNS configuration instructions

---

## Troubleshooting

### Build Errors
- Check the build logs on Vercel Dashboard
- Ensure `npm run build` works locally first
- All dependencies are in `package.json`

### Runtime Errors
- Check the Function Logs on Vercel Dashboard
- Ensure localStorage is used client-side only (already handled)

### Deployment Failures
- Verify git repository is up to date
- Check Vercel status page
- Try redeploying from Vercel Dashboard

---

## Post-Deployment

Once deployed, your landing page builder will be live at your Vercel URL. Users can:
- Create landing pages
- Save to their browser's localStorage
- Export as HTML files
- Access from any device

**Note**: localStorage data is device/browser-specific and won't sync across devices.
