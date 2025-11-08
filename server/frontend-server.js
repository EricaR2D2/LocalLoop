import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3000;

// Serve static files from public directory
app.use(express.static(join(__dirname, '..', 'public')));

app.listen(PORT, () => {
  console.log(`🌐 LocalLoop Frontend running on http://localhost:${PORT}`);
  console.log(`📱 Open your browser to see the dashboard`);
});

