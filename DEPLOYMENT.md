# GCP App Engine Deployment Guide

This guide explains how to deploy both the Catalyst marketing site and FinCoach app to Google Cloud Platform App Engine.

## Prerequisites

1. **Google Cloud SDK installed**
   ```bash
   # Install gcloud CLI if not already installed
   # Visit: https://cloud.google.com/sdk/docs/install
   ```

2. **GCP Project created**
   - Create a new project in Google Cloud Console
   - Enable App Engine API
   - Enable Cloud Build API

3. **Application Default Credentials (ADC) configured**

## Setup Instructions

### Step 1: Authenticate with Google Cloud

```bash
# Login to your Google account
gcloud auth login

# Set application default credentials
gcloud auth application-default login

# Set your project ID
gcloud config set project YOUR_PROJECT_ID
```

### Step 2: Initialize App Engine

```bash
# Initialize App Engine in your project (first time only)
gcloud app create --region=us-central
```

### Step 3: Build the Application

The build process will:
1. Build the FinCoach Expo web app
2. Copy it to the Next.js public directory
3. Build the Next.js application

```bash
npm run build
```

### Step 4: Deploy to App Engine

```bash
# Deploy using the npm script
npm run gcp:deploy

# Or use gcloud directly
gcloud app deploy

# To see logs
gcloud app logs tail -s default
```

## Environment Variables

The API key is configured in `app.yaml`:
- `OPENAI_API_KEY` - OpenAI API key for chat functionality
- `NEXT_PUBLIC_OPENAI_API_KEY` - Public-facing API key reference

**Important:** The API key in `app.yaml` is deployed with your application. For production, consider using Google Secret Manager:

```bash
# Store API key in Secret Manager (recommended for production)
echo -n "your-api-key" | gcloud secrets create openai-api-key --data-file=-

# Grant access to App Engine service account
gcloud secrets add-iam-policy-binding openai-api-key \
    --member="serviceAccount:YOUR_PROJECT_ID@appspot.gserviceaccount.com" \
    --role="roles/secretmanager.secretAccessor"
```

## Accessing Your Deployed App

After deployment, your app will be available at:
```
https://YOUR_PROJECT_ID.uc.r.appspot.com
```

- Main Catalyst site: `https://YOUR_PROJECT_ID.uc.r.appspot.com/`
- FinCoach demo: `http://localhost:8081` (as configured in the demo buttons)

## File Structure

```
catalyst-app/
├── app.yaml                 # App Engine configuration
├── .gcloudignore           # Files to exclude from deployment
├── next.config.mjs         # Next.js config with rewrites
├── package.json            # Build scripts
├── app/                    # Next.js pages
├── components/             # React components
├── public/                 # Static assets
│   └── fincoach-Accenture-master/  # Built FinCoach app
└── fincoach-Accenture-master/      # FinCoach source
```

## API Routes

The following API routes are available:
- `/api/chat` - Chat with AI financial advisor
- `/api/analyze` - Analyze financial data
- `/api/generate` - Generate financial plans

All routes use the `OPENAI_API_KEY` from environment variables.

## Troubleshooting

### Build Issues

If the build fails:
```bash
# Clean node_modules and rebuild
rm -rf node_modules fincoach-Accenture-master/node_modules
npm install
cd fincoach-Accenture-master && npm install && cd ..
npm run build
```

### Deployment Issues

```bash
# Check deployment status
gcloud app describe

# View recent deployments
gcloud app versions list

# View logs
gcloud app logs tail -s default

# Rollback to previous version if needed
gcloud app versions list
gcloud app services set-traffic default --splits=PREVIOUS_VERSION=1
```

### API Key Issues

If API calls fail:
1. Verify API key is set in `app.yaml`
2. Check that the key is valid in OpenAI dashboard
3. Ensure environment variables are loaded:
   ```bash
   gcloud app versions describe VERSION_ID --service=default
   ```

## Cost Management

App Engine pricing:
- **F2 instance class**: ~$0.10/hour when active
- **Automatic scaling**: Scales to 0 when idle (no cost)
- **Storage**: Minimal cost for static files

To minimize costs:
- Use automatic scaling (configured in `app.yaml`)
- Set `min_instances: 0` for development
- Monitor usage in GCP Console

## Security Best Practices

1. **API Keys**: Move to Secret Manager for production
2. **HTTPS**: Already enforced in `app.yaml` (`secure: always`)
3. **IAM**: Review and restrict service account permissions
4. **Firewall**: Configure App Engine firewall rules if needed

## Next Steps

1. Set up custom domain (optional)
2. Configure CDN (Cloud CDN)
3. Set up monitoring and alerts
4. Enable Cloud Armor for DDoS protection
5. Configure backup and disaster recovery


