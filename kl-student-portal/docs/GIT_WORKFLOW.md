# KL Student Portal - Version Control & Git Workflow

## Version Control Strategy

### Semantic Versioning Format
```
MAJOR.MINOR.PATCH
v1.0.0

MAJOR - Breaking changes, significant new features
MINOR - New features, backward compatible
PATCH - Bug fixes, improvements
```

## Branch Strategy (Git Flow)

### Main Branches
- **main** - Production-ready code (stable releases)
- **develop** - Integration branch for features (pre-release)

### Supporting Branches
- **feature/** - New feature development
- **bugfix/** - Bug fixes
- **release/** - Release preparation
- **hotfix/** - Production fixes

### Branch Naming Convention
```
feature/user-authentication
feature/course-enrollment
bugfix/jwt-validation
release/v1.1.0
hotfix/database-connection
```

## Workflow Examples

### 1. Creating a New Feature

```bash
# Update develop branch
git checkout develop
git pull origin develop

# Create feature branch
git checkout -b feature/new-feature

# Make changes and commits
git add .
git commit -m "[FEAT] Add new feature description"

# Push to remote
git push origin feature/new-feature

# Create Pull Request on GitHub
# - Request review
# - Address feedback
# - Merge to develop
```

### 2. Creating a Release

```bash
# Create release branch from develop
git checkout -b release/v1.1.0

# Update version numbers
# - package.json (backend & frontend)
# - versions/VERSION.json
# - versions/CHANGELOG.md

git add .
git commit -m "chore: Bump version to v1.1.0"

# Test and fix bugs if needed
# When ready, merge to main and develop

git checkout main
git merge --no-ff release/v1.1.0
git tag -a v1.1.0 -m "Release v1.1.0"

git checkout develop
git merge --no-ff release/v1.1.0

# Clean up
git branch -d release/v1.1.0
```

### 3. Hotfix for Production

```bash
# Create hotfix from main
git checkout -b hotfix/critical-fix

# Make and commit fix
git commit -m "[FIX] Critical bug fix"

# Merge back to main and develop
git checkout main
git merge --no-ff hotfix/critical-fix
git tag -a v1.0.1 -m "Hotfix v1.0.1"

git checkout develop
git merge --no-ff hotfix/critical-fix

# Clean up
git branch -d hotfix/critical-fix
```

## Commit Message Format

### Structure
```
[TYPE] Brief description (50 chars max)

Optional body with more details
Wrap at 72 characters

Closes #123 (if fixing an issue)
```

### Types
```
FEAT     - New feature
FIX      - Bug fix
DOCS     - Documentation
STYLE    - Code style (formatting, missing semicolons, etc)
REFACTOR - Code refactoring without feature changes
TEST     - Adding or updating tests
CHORE    - Build, dependencies, tooling
PERF     - Performance improvements
```

### Examples
```
[FEAT] Add student profile update functionality
[FIX] Fix JWT validation error on expired tokens
[DOCS] Update API documentation
[STYLE] Format code with Prettier
[REFACTOR] Simplify enrollment logic
[TEST] Add unit tests for student controller
[CHORE] Update dependencies
[PERF] Optimize database queries
```

## Pull Request Checklist

Before creating a PR, ensure:
- [ ] Branch is up-to-date with develop
- [ ] Code follows project standards
- [ ] No console.log or debug code
- [ ] Tests are passing
- [ ] Error handling implemented
- [ ] Documentation updated
- [ ] No sensitive data in commits

### PR Template
```markdown
## Description
Brief description of changes

## Type
- [ ] Feature
- [ ] Bug Fix
- [ ] Documentation
- [ ] Refactoring

## Related Issue
Closes #123

## Changes
- Change 1
- Change 2

## Testing
How to test these changes

## Screenshots
(if applicable)
```

## Version Update Checklist

When releasing a new version:

### 1. Backend (backend/package.json)
```json
{
  "version": "1.1.0"
}
```

### 2. Frontend (frontend/package.json)
```json
{
  "version": "1.1.0"
}
```

### 3. Version JSON (versions/VERSION.json)
```json
{
  "currentVersion": "1.1.0",
  "versions": [
    {
      "version": "1.1.0",
      "date": "2025-11-28",
      "status": "stable",
      "features": [...]
    }
  ]
}
```

### 4. Changelog (versions/CHANGELOG.md)
```markdown
## v1.1.0 - November 28, 2025
### Added
- New feature 1
- New feature 2

### Fixed
- Bug fix 1

### Changed
- Change 1
```

## Git Configuration

### Local Setup
```bash
# Configure user
git config user.name "Your Name"
git config user.email "your.email@university.com"

# Global setup
git config --global user.name "Your Name"
git config --global user.email "your.email@university.com"
```

### Useful Aliases
```bash
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual 'log --graph --oneline --all'
```

## Common Commands

### Daily Workflow
```bash
# Check status
git status

# Add changes
git add .

# Commit changes
git commit -m "[TYPE] Description"

# Push to remote
git push origin branch-name

# Pull latest changes
git pull origin branch-name

# View history
git log --oneline

# Undo last commit (not pushed)
git reset HEAD~1

# View diff
git diff
```

### Branch Management
```bash
# List branches
git branch -a

# Create and switch branch
git checkout -b feature/name

# Delete branch
git branch -d branch-name

# Rename branch
git branch -m old-name new-name

# Switch branch
git checkout branch-name
```

### Merging and Rebasing
```bash
# Merge branch
git merge feature/name

# Rebase current branch
git rebase develop

# Abort rebase
git rebase --abort
```

## Release Process

### Steps for Release
1. Update version numbers (major, minor, or patch)
2. Update CHANGELOG.md with new features and fixes
3. Create release branch from develop
4. Update VERSION.json
5. Create and test build
6. Merge to main with tag
7. Merge back to develop
8. Create GitHub release notes

### Tagging
```bash
# Create annotated tag
git tag -a v1.1.0 -m "Release version 1.1.0"

# List tags
git tag -l

# Push tags
git push origin v1.1.0
git push origin --tags

# Delete tag
git tag -d v1.1.0
```

## Monitoring & CI/CD

### GitHub Actions (Optional Setup)
Create `.github/workflows/tests.yml`:
```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: cd backend && npm install && npm test
      - run: cd frontend && npm install && npm test
```

## Best Practices

1. **Commit Often** - Small, logical commits
2. **Write Clear Messages** - Descriptive commit messages
3. **Pull Before Push** - Always sync before pushing
4. **Review Before Merge** - Peer review important
5. **Test Before Release** - Comprehensive testing
6. **Document Changes** - Keep CHANGELOG updated
7. **Use Branches** - Never commit directly to main
8. **Tag Releases** - Create version tags

## Troubleshooting

### Merge Conflicts
```bash
# View conflicts
git diff

# Accept incoming/current changes
git checkout --theirs <file>
git checkout --ours <file>

# Resolve manually and commit
git add .
git commit -m "[FIX] Resolve merge conflicts"
```

### Undo Changes
```bash
# Undo uncommitted changes
git checkout -- <file>

# Undo all local changes
git reset --hard HEAD

# Undo pushed commits (creates new commit)
git revert <commit-hash>
```

### Stash Changes
```bash
# Save work in progress
git stash

# List stashes
git stash list

# Apply stash
git stash pop

# Discard stash
git stash drop
```

---

**Last Updated:** November 28, 2025
