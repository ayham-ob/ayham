const express = require('express');
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname)));

app.get('/resolve', async (req, res) => {
  const shortUrl = req.query.url;
  if (!shortUrl) return res.status(400).json({ error: 'يرجى إدخال رابط مختصر' });

  try {
    const response = await axios.get(shortUrl, { maxRedirects: 5 });
    const finalUrl = response.request.res.responseUrl;
    res.json({ finalUrl });
  } catch (error) {
    console.error('خطأ أثناء فك الرابط:', error.message);
    res.status(500).json({ error: 'فشل في فك الرابط المختصر' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ الخادم يعمل على http://localhost:${PORT}`));
