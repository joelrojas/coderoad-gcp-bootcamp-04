const functions = require('@google-cloud/functions-framework');
const express = require('express');
const app = express();
const path = require('path');

// In-memory visitor counter (Note: Resets on instance restart)
let visitorCount = 0;

// API endpoint to track visits
app.get('/api/visit', (req, res) => {
    visitorCount++;
    res.json({ count: visitorCount });
});

// Serve static files from the current directory
app.use(express.static(__dirname));

// Fallback to index.html for any other requests
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

functions.http('website', app);
