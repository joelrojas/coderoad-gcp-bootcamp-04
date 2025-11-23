# Nexus Core - Serverless Website

This project is a serverless landing page featuring an interactive "Neural Network" visualization and a live visitor counter. It is built with HTML, CSS, and JavaScript (Node.js) and deployed on Google Cloud Functions.

## Features
- **Interactive Visuals**: Particle network animation using HTML5 Canvas.
- **Visitor Counter**: Tracks how many times the page has been accessed (resets on server restart).
- **Serverless**: Runs entirely on Google Cloud Functions.

## Deployment Steps

To deploy this project to Google Cloud, follow these steps:

1. **Install Google Cloud SDK**: Ensure you have the `gcloud` CLI installed and authenticated.
2. **Open Terminal**: Navigate to this project folder.
3. **Deploy**: Run the following command:

```bash
gcloud functions deploy serverless-website \
  --project [YOUR_PROJECT_ID] \
  --runtime nodejs20 \
  --trigger-http \
  --allow-unauthenticated \
  --entry-point website \
  --source . \
  --region us-central1
```

### Command Parameters Explained

*   `serverless-website`: The name you want to give to your Cloud Function.
*   `--project [YOUR_PROJECT_ID]`: **Crucial**. This is the ID of your Google Cloud project.
    *   **How to find it**: Go to the [Google Cloud Console Dashboard](https://console.cloud.google.com/home/dashboard). The "Project ID" is listed in the "Project Info" card (e.g., `indigo-almanac-477919-c9`).
*   `--runtime nodejs20`: Specifies the environment to run your code.
    *   **Note**: This changes based on your language. For Python, you might use `python310` or `python311`. For Go, `go121`. Check the [Cloud Functions Runtime support](https://cloud.google.com/functions/docs/concepts/execution-environment) for valid values.
*   `--trigger-http`: Tells Google Cloud that this function should be accessible via a web URL (HTTP request).
*   `--allow-unauthenticated`: **Important**. This makes your website public so anyone on the internet can visit it without logging in. Without this, only authorized users can see it.
*   `--entry-point website`: The specific function name in your code (`index.js`) that should be executed. In our `index.js`, we have `functions.http('website', app);`.
*   `--source .`: Tells the command to upload all files in the *current directory* (`.`) to Google Cloud.
*   `--region us-central1`: The physical location of the server. `us-central1` (Iowa) is a common default, but you can choose others like `europe-west1` or `asia-northeast1`.
