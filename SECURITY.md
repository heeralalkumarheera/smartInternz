# Security Guidelines

## Sensitive Information

This project contains sensitive configuration that should **NEVER** be committed to version control. All sensitive files are protected by `.gitignore`.

### Protected Files & Information

The following are automatically excluded from version control:

#### Environment Variables (`.env` files)
- **Backend**: `.env` - Contains MongoDB URI and OpenAI API key
- **Frontend**: `.env.local` - Contains backend API URL and optional tokens
- All other `.env.*` files

#### API Keys & Credentials
Never commit files containing:
- OpenAI API keys
- MongoDB credentials
- AWS, Azure, or GCP credentials
- OAuth tokens
- SSH private keys
- Database passwords
- Any other authentication tokens

#### Node Modules
- `node_modules/` directories (large and regenerable)
- `package-lock.json` (if using npm)
- `yarn.lock` (if using yarn)

### Setup for Developers

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/smartInternz.git
   cd smartInternz
   ```

2. **Install dependencies**
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd ../frontend
   npm install
   ```

3. **Configure environment variables**

   **Backend** (`backend/.env`):
   ```bash
   cp backend/.env.example backend/.env
   ```
   Then edit `backend/.env` and add:
   - Your MongoDB Atlas connection string
   - Your OpenAI API key
   - Your CORS allowed origins

   **Frontend** (`frontend/.env.local`):
   ```bash
   cp frontend/.env.example frontend/.env.local
   ```
   Then edit `frontend/.env.local` and add:
   - Your backend API URL (usually `http://localhost:5000` for development)

## Best Practices

### 1. API Keys Management
- Use `.env` files for local development
- Use environment variables in CI/CD pipelines
- Rotate API keys regularly
- Never log or expose API keys

### 2. MongoDB Credentials
- Always use MongoDB Atlas with IP whitelist
- Use connection string URI encoding for special characters
- Never use the same credentials across environments
- Regularly audit database access

### 3. OpenAI API Key
- Get your API key from: https://platform.openai.com/api-keys
- Store only in `.env` file (never in code)
- Monitor usage at: https://platform.openai.com/account/usage/overview
- Set spending limits to avoid unexpected charges

### 4. Git Security
- Always check `.gitignore` before committing
- Use `git diff` to verify no sensitive data is staged
- Consider using `git-secrets` pre-commit hook
- Review `.gitignore` changes carefully

### 5. Production Deployment
Use your hosting platform's environment variable management:
- **Vercel**: Project Settings → Environment Variables
- **Heroku**: Config Vars in Settings
- **AWS**: Systems Manager Parameter Store or Secrets Manager
- **Azure**: Key Vault
- **Docker**: Use `--env-file` or Docker secrets

### 6. CI/CD Pipelines
- Never hardcode secrets in workflow files
- Use encrypted secrets management
- Use service accounts with limited permissions
- Rotate credentials regularly

## Security Checking

Before pushing to GitHub:

```bash
# Check which files will be committed
git status

# Review staged changes
git diff --staged

# Verify no .env files are staged
git status | grep -i "\.env"

# Search for common secret patterns (optional)
git grep -i "api.?key\|password\|secret" -- '*.js' '*.ts' '*.json'
```

## If Sensitive Data Was Exposed

1. **Immediately**:
   - Regenerate all exposed API keys
   - Rotate database credentials
   - Check service usage logs

2. **Clean Git History**:
   ```bash
   # Remove all history of a file
   git filter-branch --tree-filter 'rm -f .env' HEAD
   
   # Or use git-filter-repo (recommended)
   git-filter-repo --path .env --invert-paths
   ```

3. **Alert Team**:
   - Notify all developers
   - Update documentation
   - Audit access logs

## Additional Resources

- [GitHub: Managing commit signatures](https://docs.github.com/en/authentication/managing-commit-signature-verification)
- [OWASP: Secrets Management](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)
- [OpenAI: API Security](https://platform.openai.com/docs/guides/gpt-best-practices)
- [MongoDB: Security Best Practices](https://docs.mongodb.com/manual/security/)

## Questions?

If you have security concerns or believe you've found a vulnerability, please contact the maintainers privately rather than opening a public issue.
