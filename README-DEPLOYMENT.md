# Catalyst + FinCoach - GCP Deployment Guide

This project combines the Catalyst marketing site (Next.js) with the FinCoach financial advisor app (Expo/React Native Web) into a single deployable application for Google Cloud Platform App Engine.

## 🚀 Quick Start

### Prerequisites

1. **Google Cloud SDK** - [Install gcloud CLI](https://cloud.google.com/sdk/docs/install)
2. **Node.js 20+** - For building the applications
3. **GCP Project** - With App Engine and Cloud Build APIs enabled
4. **OpenAI API Key** - Already configured in `apikey.txt`

### One-Command Deployment

**Windows (PowerShell):**
```powershell
.\deploy.ps1
```

**Mac/Linux (Bash):**
```bash
chmod +x deploy.sh
./deploy.sh
```

## 📋 Manual Deployment Steps

### 1. Authenticate with Google Cloud

```bash
# Login to Google Cloud
gcloud auth login

# Set application default credentials (for ADC)
gcloud auth application-default login

# Set your project ID
gcloud config set project YOUR_PROJECT_ID

# Initialize App Engine (first time only)
gcloud app create --region=us-central
```

### 2. Configure Environment Variables

The OpenAI API key is already set in `app.yaml` from `fincoach-Accenture-master/apikey.txt`:

```yaml
env_variables:
  OPENAI_API_KEY: "sk-proj-..."
  NEXT_PUBLIC_OPENAI_API_KEY: "sk-proj-..."
```

### 3. Build the Applications

```bash
# Build FinCoach web app
cd fincoach-Accenture-master
npm install
npx expo export -p web
cd ..

# Copy FinCoach to public directory
Copy-Item -Recurse fincoach-Accenture-master/dist public/fincoach-Accenture-master

# Build Next.js app (this will also build FinCoach via prebuild script)
npm install
npm run build
```

### 4. Deploy to App Engine

```bash
# Deploy
gcloud app deploy

# View logs
gcloud app logs tail -s default

# Open in browser
gcloud app browse
```

## 🏗️ Architecture

### Application Structure

```
catalyst-app/
├── app/                          # Next.js pages
│   ├── page.tsx                 # Main landing page
│   └── layout.tsx               # Root layout
├── public/                       # Static assets
│   ├── fincoach-Accenture-master/  # Built FinCoach app (deployed)
│   ├── accenture-logo.png
│   └── catalyst-combined-logo.png
├── fincoach-Accenture-master/    # FinCoach source code
│   ├── app/                     # Expo Router pages
│   ├── components/              # React components
│   ├── lib/                     # AI service, storage, utils
│   └── dist/                    # Build output (→ public/)
├── app.yaml                      # GCP App Engine config
├── .gcloudignore                # Files excluded from deployment
└── next.config.mjs              # Next.js config with rewrites
```

### How It Works

1. **Catalyst App (Next.js)**: Marketing site with demo buttons
2. **FinCoach App (Expo)**: Built for web and served as static files
3. **API Routes**: Next.js API routes handle OpenAI chat requests
4. **Routing**: Next.js rewrites route `/_expo/static/*` to FinCoach assets

### API Routes

All routes use the OpenAI API key from environment variables:

- **`/api/chat`** - Chat with AI financial advisor
  - POST with `{ message, settings }`
  - Returns streaming or complete response
  
- **`/api/analyze`** - Analyze financial data
  - POST with CSV data
  - Returns insights and recommendations
  
- **`/api/generate`** - Generate financial plans
  - POST with user goals and data
  - Returns personalized plan

## 🔐 Security Configuration

### API Key Management

**Current Setup (Development):**
- API key in `app.yaml` (environment variables)
- Excluded from git via `.gitignore`

**Production Recommendation:**
Use Google Secret Manager for enhanced security:

```bash
# Create secret
echo -n "your-api-key" | gcloud secrets create openai-api-key --data-file=-

# Grant access to App Engine
gcloud secrets add-iam-policy-binding openai-api-key \
    --member="serviceAccount:YOUR_PROJECT_ID@appspot.gserviceaccount.com" \
    --role="roles/secretmanager.secretAccessor"
```

Then update `app.yaml`:
```yaml
env_variables:
  OPENAI_API_KEY: ${OPENAI_API_KEY}  # Reference from Secret Manager
```

### Files Excluded from Deployment

Via `.gcloudignore`:
- `node_modules/`
- `.env*` files
- `apikey.txt`
- Build artifacts (`.next/`, `dist/`)
- Development files

Via `.gitignore`:
- API keys (`apikey.txt`)
- Environment files (`.env*`)
- Build outputs
- GCP credentials

## 🌐 Accessing Your App

After deployment:

- **Main Site**: `https://YOUR_PROJECT_ID.uc.r.appspot.com/`
- **FinCoach Demo**: Click any "Demo" button on the main site
  - Currently routes to `http://localhost:8081`
  - Update `app/page.tsx` to route to deployed FinCoach if needed

## 📊 Monitoring & Logs

### View Logs

```bash
# Tail logs in real-time
gcloud app logs tail -s default

# Read recent logs
gcloud app logs read --limit=50

# Filter by severity
gcloud app logs read --level=error
```

### Check Deployment Status

```bash
# Current app info
gcloud app describe

# List versions
gcloud app versions list

# List services
gcloud app services list
```

## 💰 Cost Management

### App Engine Pricing

- **Instance Class**: F2 (~$0.10/hour when active)
- **Automatic Scaling**: Configured to scale to 0 when idle
- **Storage**: Minimal cost for static files
- **Outbound Traffic**: Pay per GB

### Cost Optimization

Current `app.yaml` configuration:
```yaml
automatic_scaling:
  min_instances: 0      # Scales to 0 when idle (no cost)
  max_instances: 10     # Caps max instances
  target_cpu_utilization: 0.65  # Efficient scaling
```

**Recommendations:**
- Development: Keep `min_instances: 0`
- Production: Set `min_instances: 1` for faster response
- Monitor usage in GCP Console

## 🔧 Troubleshooting

### Build Failures

```bash
# Clean and rebuild
rm -rf node_modules fincoach-Accenture-master/node_modules
rm -rf .next fincoach-Accenture-master/dist
npm install
cd fincoach-Accenture-master && npm install && cd ..
npm run build
```

### Deployment Errors

```bash
# Check deployment logs
gcloud app logs tail -s default

# Describe current version
gcloud app versions describe VERSION_ID --service=default

# Rollback if needed
gcloud app versions list
gcloud app services set-traffic default --splits=PREVIOUS_VERSION=1
```

### API Call Failures

1. **Verify API key** in `app.yaml`:
   ```bash
   gcloud app versions describe $(gcloud app versions list --service=default --sort-by=~version --limit=1 --format="value(version)") --service=default
   ```

2. **Check OpenAI API key validity** at [OpenAI Platform](https://platform.openai.com/api-keys)

3. **Test API route** locally:
   ```bash
   npm run dev
   # Visit http://localhost:3000 and test chat
   ```

4. **Check environment variables** are loaded:
   ```bash
   gcloud app versions describe VERSION_ID --service=default | grep env_variables -A 5
   ```

### Common Issues

**Issue**: "OPENAI_API_KEY not configured"
- **Solution**: Ensure `app.yaml` has the API key in `env_variables`

**Issue**: Static files not loading (404)
- **Solution**: Run `npm run build:fincoach` to rebuild FinCoach
- Check `public/fincoach-Accenture-master/` exists

**Issue**: Deployment takes too long
- **Solution**: Check `.gcloudignore` excludes `node_modules/`
- Ensure build artifacts are pre-built before deployment

## 🚀 Next Steps

### Production Readiness

1. **Custom Domain**
   ```bash
   gcloud app domain-mappings create www.yourdomain.com
   ```

2. **SSL Certificate**
   - Automatically provisioned by App Engine

3. **Secret Manager**
   - Move API keys to Secret Manager (see Security section)

4. **Monitoring**
   ```bash
   # Set up alerting
   gcloud alpha monitoring policies create --notification-channels=CHANNEL_ID
   ```

5. **Cloud CDN**
   - Enable for static assets caching

6. **Cloud Armor**
   - DDoS protection and WAF

### Continuous Deployment

Set up CI/CD with Cloud Build:

```yaml
# cloudbuild.yaml
steps:
  - name: 'gcr.io/cloud-builders/npm'
    args: ['install']
  - name: 'gcr.io/cloud-builders/npm'
    args: ['run', 'build']
  - name: 'gcr.io/cloud-builders/gcloud'
    args: ['app', 'deploy']
```

## 📞 Support

- **GCP Documentation**: https://cloud.google.com/appengine/docs
- **Next.js Deployment**: https://nextjs.org/docs/deployment
- **Expo Web**: https://docs.expo.dev/guides/web/

## 📝 License

Private project for Catalyst Consulting.


