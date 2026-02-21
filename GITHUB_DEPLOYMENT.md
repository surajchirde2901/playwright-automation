# 🚀 GitHub Deployment Guide

## Quick Setup Steps

### Step 1: Create a Repository on GitHub

1. Go to [GitHub.com](https://github.com)
2. Click the **+** icon in the top right corner
3. Select **New repository**
4. Fill in the details:
   - **Repository name**: `playwright-automation` (or your preferred name)
   - **Description**: Professional Playwright Page Object Model Framework for Sauce Demo automation testing
   - **Visibility**: Public (or Private if you prefer)
   - **Don't** initialize with README (we already have one)
5. Click **Create repository**

### Step 2: Push Your Code to GitHub

After creating the repository, GitHub will show you commands. Use these instead:

```bash
# Navigate to your project
cd /Users/surajrajendrachirde/Practices/Playwright

# Add GitHub remote (replace USERNAME and REPO_NAME)
git remote add origin https://github.com/surajchirde2901/playwright-automation.git

# Rename branch to main (if needed)
git branch -M main

# Push code to GitHub
git push -u origin main
```

### Step 3: Verify on GitHub

1. Go to your GitHub repository URL
2. You should see all your files:
   - ✅ src/ (page objects, fixtures, utils)
   - ✅ tests/ (test files)
   - ✅ README.md and documentation
   - ✅ package.json and playwright.config.ts

---

## Using GitHub Personal Access Token (Recommended)

If you get authentication errors, use a Personal Access Token:

### Step 1: Create Personal Access Token
1. Go to GitHub Settings → [Developer settings](https://github.com/settings/tokens)
2. Click **Tokens (classic)** on the left
3. Click **Generate new token**
4. Select **Generate new token (classic)**
5. Fill in:
   - **Note**: Playwright Framework
   - **Expiration**: 90 days (or longer)
   - **Scopes**: Check ✅ `repo` (Full control of private repositories)
6. Click **Generate token**
7. **Copy the token** (you won't see it again!)

### Step 2: Use Token for Authentication

```bash
# When pushing, use token instead of password
git push -u origin main

# When prompted for password, paste your token instead
# Username: surajchirde2901
# Password: [paste your token here]
```

---

## SSH Setup (Alternative - More Secure)

If you prefer SSH keys:

```bash
# Generate SSH key (if you don't have one)
ssh-keygen -t ed25519 -C "surajchirde@example.com"

# Add SSH key to GitHub
# 1. Open ~/.ssh/id_ed25519.pub
# 2. Go to GitHub Settings → SSH and GPG keys
# 3. Click New SSH key
# 4. Paste your key

# Use SSH remote instead of HTTPS
git remote add origin git@github.com:surajchirde2901/playwright-automation.git
git push -u origin main
```

---

## Default Commands to Use

```bash
# Navigate to project
cd /Users/surajrajendrachirde/Practices/Playwright

# Check git status
git status

# View commit history
git log --oneline

# Make changes to files
# ... edit files ...

# Stage changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push origin main

# Pull latest from GitHub
git pull origin main
```

---

## Adding More Commits

After the initial push, when you make changes:

```bash
# 1. Make your changes
# ... edit files ...

# 2. Check status
git status

# 3. Add files
git add .

# 4. Commit
git commit -m "feat: Add new test cases for product filtering"

# 5. Push
git push origin main
```

---

## Useful Git Commands

```bash
# View remote
git remote -v

# Change remote URL
git remote set-url origin https://github.com/surajchirde2901/new-repo.git

# Create a new branch
git checkout -b feature/new-feature

# Switch branch
git checkout main

# Merge branch
git merge feature/new-feature

# Delete branch
git branch -d feature/new-feature

# View all branches
git branch -a
```

---

## Good Commit Message Examples

```
feat: Add product sorting functionality
fix: Fix cart item count validation
docs: Update README with new API methods
test: Add tests for checkout process
refactor: Reorganize page object structure
perf: Optimize wait times in selectors
chore: Update dependencies
```

---

## Repository Structure for GitHub

Your GitHub repository will have:

```
playwright-automation/
├── src/
│   ├── pages/           (6 page objects)
│   ├── fixtures/        (test fixtures)
│   └── utils/          (utilities)
├── tests/              (12+ test cases)
├── .github/            (GitHub Actions workflows)
├── playwright.config.ts
├── package.json
├── README.md           ⭐ Main documentation
├── QUICK_START.md      ⭐ Getting started
├── PROJECT_FILES_INDEX.md
├── ERROR_HANDLING_GUIDE.md
├── FRAMEWORK_OVERVIEW.md
├── TEST_CONFIGURATION.md
└── .gitignore
```

---

## Enabling GitHub Actions (Optional)

GitHub Actions are already configured! Check `.github/workflows/playwright.yml`

To enable automatic testing:
1. Go to your repository
2. Click **Actions** tab
3. Enable GitHub Actions if prompted
4. Tests will run automatically on push

---

## Protecting Main Branch (Recommended)

For production quality:

1. Go to repository **Settings**
2. Click **Branches** on the left
3. Click **Add rule**
4. Branch name pattern: `main`
5. Check:
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass
6. Click **Create**

---

## Badges for README (Optional)

Add to your README.md:

```markdown
[![Playwright Tests](https://github.com/surajchirde2901/playwright-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/surajchirde2901/playwright-automation/actions)

[![Node.js Package](https://github.com/surajchirde2901/playwright-automation/actions/workflows/npm-publish.yml/badge.svg)](https://github.com/surajchirde2901/playwright-automation/actions)
```

---

## Troubleshooting

### **Error: "fatal: not a git repository"**
```bash
cd /Users/surajrajendrachirde/Practices/Playwright
git init
```

### **Error: "Permission denied"**
- Use personal access token instead of password
- Or use SSH key setup
- Check user permissions on GitHub

### **Error: "rejected because the tip of your current branch is behind"**
```bash
git pull origin main
git push origin main
```

### **Forgot to add files before commit?**
```bash
git add .
git commit --amend --no-edit
git push origin main --force
```

---

## Next Steps

1. ✅ Create GitHub repository
2. ✅ Push code using commands above
3. ✅ Add collaborators if needed
4. ✅ Enable GitHub Actions
5. ✅ Protect main branch
6. ✅ Document in README

---

## Your GitHub URLs

Once pushed:
- **Repository**: `https://github.com/surajchirde2901/playwright-automation`
- **Clone URL**: `git clone https://github.com/surajchirde2901/playwright-automation.git`
- **Issues**: `https://github.com/surajchirde2901/playwright-automation/issues`
- **Discussions**: `https://github.com/surajchirde2901/playwright-automation/discussions`

---

## Support

Need help?
- 📖 Read [README.md](./README.md)
- 🚀 Check [QUICK_START.md](./QUICK_START.md)
- 🐛 See [ERROR_HANDLING_GUIDE.md](./ERROR_HANDLING_GUIDE.md)
- 📚 Review [PROJECT_FILES_INDEX.md](./PROJECT_FILES_INDEX.md)

Happy deploying! 🎉
