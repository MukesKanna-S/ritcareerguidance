# 🚀 Complete n8n Setup Guide (100% Free & Beginner-Friendly)

## What is n8n?
n8n is an automation tool that runs workflows on your computer. Think of it like "IFTTT" or "Zapier" but **completely free** and you control it.

---

## Step 1: Install and Start n8n

### Run this command in your terminal (from your project root):
```bash
npx n8n
```

**What will happen:**
- n8n will download and install automatically (first time only)
- It will start a local server at `http://localhost:5678`
- A browser window should open automatically

**Important:** Keep this terminal window open while using n8n!

---

## Step 2: First Time Setup

When n8n opens in your browser:

1. **Create an Owner Account** (Local only, not sent anywhere):
   - Email: `your-email@example.com` (can be anything)
   - Password: Choose a secure password

2. You'll see the n8n dashboard - this is your automation home!

---

## Step 3: Connect to Your Database

Before importing workflows, you need to set up database credentials.

### Creating Postgres Credentials:

1. In n8n, click **Settings** (gear icon) → **Credentials**
2. Click **+ Add Credential**
3. Search for "Postgres" and select it
4. Fill in the details from your `.env` file:

   **Example:**
   ```
   Host: your-neon-db-host.neon.tech
   Database: your-database-name
   User: your-db-username
   Password: your-db-password
   Port: 5432
   SSL: true (Enable)
   ```

   > **Where to find these?** 
   > Open your `.env` file and look at `DATABASE_URL`. It looks like:
   > `postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require`

5. Click **Test Connection** to verify
6. Click **Save**
7. **Remember the name** you give this credential (e.g., "Local Postgres")

---

## Step 4: Import Your First Workflow

I've created **5 ready-to-use workflows** for you in `n8n_workflows/`:

### Let's start with "Daily Tech Pulse":

1. In n8n, click **+ Add Workflow** (top right)
2. Click the **three dots** menu (⋮) → **Import from File**
3. Navigate to: `c:\TestFYProject\ritcareerguidance\n8n_workflows\daily_tech_pulse.json`
4. Click **Import**

### Update the Database Connection:

1. You'll see the workflow with 3 nodes: Start → Dev.to RSS → Save to DB
2. Click on the **"Save to DB"** node (the Postgres one)
3. In the right panel, find **Credentials** dropdown
4. Select the Postgres credential you created earlier
5. Click **Save** (top right)

---

## Step 5: Test Your First Workflow

1. Click the **Play** button (▶) next to the workflow name
2. The workflow will:
   - Fetch latest React articles from Dev.to
   - Save them to your `FeedItem` database table
3. You should see green checkmarks ✅ on each node
4. **Go to your Dashboard** in the app - you'll see real news!

---

## Step 6: Import All Other Workflows

Repeat **Step 4** for these files:

1. **`job_scout.json`** - Scrapes free job boards
2. **`course_deals.json`** - Updates course deals weekly
3. **`mentor_verification.json`** - Verifies mentors (webhook-based)
4. **`weekly_report.json`** - Sends weekly emails to users

**For each workflow**, remember to:
- Select your Postgres credential in database nodes
- For email workflows, you'll need to add Gmail SMTP credentials (see Step 7)

---

## Step 7: Setting Up Email (Optional but Recommended)

For `weekly_report.json` and `mentor_verification.json`:

### Gmail SMTP Setup (100% Free):

1. Go to your **Google Account** → **Security**
2. Enable **2-Step Verification** (if not already enabled)
3. Search for **"App Passwords"** 
4. Create a new app password for "n8n"
5. **Copy the 16-character password**

### In n8n:

1. Go to **Credentials** → **+ Add Credential**
2. Search for "SMTP" and select it
3. Fill in:
   ```
   User: your-gmail@gmail.com
   Password: <paste the 16-char app password>
   Host: smtp.gmail.com
   Port: 465
   SSL/TLS: true
   ```
4. Click **Save**

---

## Step 8: Schedule Your Workflows

To run workflows automatically:

1. Open any workflow (e.g., `job_scout.json`)
2. Notice the **"Schedule Trigger"** node (if present)
3. Click it and set your preferred schedule:
   - **Daily Tech Pulse**: Every morning at 8 AM
   - **Job Scout**: Every 6 hours
   - **Course Deals**: Every Sunday
   - **Weekly Report**: Every Monday at 9 AM

4. Click **Activate** (toggle switch at top right)
5. The workflow will now run automatically on schedule!

---

## Step 9: Test Everything

### Verify Dynamic Data:

1. **Dashboard** → Should show "Daily Tech Pulse" news
2. **Jobs Page** → Should show "Aggregated" badge on scraped jobs
3. Check your database (Prisma Studio):
   ```bash
   npx prisma studio
   ```
   - Open `FeedItem` table → Should see news articles
   - Open `Job` table → Should see jobs with `isScraped: true`

---

## Troubleshooting

### "No news yet" on Dashboard?
- Run the `Daily Tech Pulse` workflow manually first (Step 5)
- Wait 10 seconds and refresh your app

### Postgres connection failed?
- Double-check your `.env` DATABASE_URL
- Make sure Neon database is active (visit neon.tech)
- Try `npx prisma db push` to sync schema

### n8n won't start?
- Close the terminal and try again
- Make sure port 5678 is not in use

---

## What's Next?

You've just built a **production-ready automation engine** with zero cost! 🎉

### Ideas to Expand:

1. **Add More RSS Feeds**: Edit `daily_tech_pulse.json` to include Hashnode, FreeCodeCamp
2. **Customize Emails**: Update `weekly_report.json` to calculate real user progress
3. **Real Mentor Verification**: Connect the webhook to your frontend's "Become Mentor" button
4. **Affiliate Revenue**: Edit `course_deals.json` to use real Udemy API keys

---

## Need Help?

- **n8n Docs**: https://docs.n8n.io
- **Community Forum**: https://community.n8n.io
- Run `npx n8n --help` in terminal

Happy Automating! 🚀
