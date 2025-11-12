# GitHub Setup Guide

This guide will help you push your Addepar replica code to GitHub.

## Current Status

✅ Git repository initialized
✅ All files committed locally
✅ GitHub CLI (gh) installed
⏳ Need to authenticate with GitHub

## Quick Setup (Recommended)

Run this single command to authenticate and push to GitHub:

```bash
cd ~/Documents/addepar-replica
gh auth login
```

Follow the prompts:
1. Select "GitHub.com"
2. Select "HTTPS" (recommended)
3. Select "Login with a web browser"
4. Copy the one-time code shown
5. Press Enter to open browser
6. Paste the code in the browser and authorize

Once authenticated, create and push to GitHub:

```bash
# Create a new public repository on GitHub
gh repo create addepar-replica --public --source=. --remote=origin --push

# Or create a private repository
gh repo create addepar-replica --private --source=. --remote=origin --push
```

That's it! Your code will be pushed to GitHub.

## Alternative: Manual Setup

If you prefer to do it manually:

### 1. Authenticate with GitHub

```bash
gh auth login
```

### 2. Create a new repository on GitHub

```bash
# Public repository
gh repo create addepar-replica --public

# Or private repository
gh repo create addepar-replica --private
```

### 3. Add remote and push

```bash
cd ~/Documents/addepar-replica
git remote add origin https://github.com/YOUR_USERNAME/addepar-replica.git
git branch -M main
git push -u origin main
```

## Automated Push Script

We've also created a helper script. After authenticating, run:

```bash
npm run push-to-github
```

This will:
- Check if you're authenticated
- Create the repository if it doesn't exist
- Push all your code to GitHub
- Open the repository in your browser

## View Your Repository

After pushing, open your repository:

```bash
gh repo view --web
```

Or visit: `https://github.com/YOUR_USERNAME/addepar-replica`

## Demo Workflow

For your demo call, you can show this workflow:

1. **Show the code was generated with Claude Code (vibe-coding)**
   ```bash
   git log --oneline
   ```

2. **Push to GitHub in real-time**
   ```bash
   npm run push-to-github
   ```

3. **Open the repository to show it's live**
   ```bash
   gh repo view --web
   ```

## Troubleshooting

### "You are not logged into any GitHub hosts"
Run: `gh auth login` and follow the prompts

### "remote origin already exists"
Run: `git remote remove origin` then try again

### Two-Factor Authentication
The `gh auth login` flow handles 2FA automatically through the web browser

## Security Notes

- Your `.env.local` file is already in `.gitignore` and won't be pushed
- Database credentials remain private on your local machine
- The `.env.example` file is safe to commit (contains no real credentials)

## Next Steps

After pushing to GitHub, you can:
- Share the repository URL with others
- Deploy to Vercel/Netlify directly from GitHub
- Enable GitHub Actions for CI/CD
- Collaborate with team members

---

**Ready to push?** Run: `gh auth login` then `gh repo create addepar-replica --public --source=. --push`
