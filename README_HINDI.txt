PAYASI QUOTEX OTC AI PRO — सेटअप (हिंदी)

इस ZIP में:
1) index.html — ऐप का इंटरफेस
2) worker.js — सुरक्षित API proxy
3) manifest.webmanifest — PWA manifest
4) sw.js — service worker
5) icon-192.png और icon-512.png — ऐप आइकन

महत्वपूर्ण वास्तविक सीमाएँ:
- OTCharts Free key में live streaming नहीं है और free allowance केवल 200 requests पहले महीने के लिए है।
- OTCharts API documentation में Free tier/availability पर विरोधाभासी अपडेट भी दिखते हैं; कुछ पेज free tier को paused बताते हैं। API key से /v1/usage और /v1/symbols जाँचें।
- Free tier में केवल पाँच instruments और एक book मिलती है। सभी Quotex OTC जोड़े के लिए paid plan चाहिए।
- ऐप में ऑटो स्कैन Free tier पर केवल डाउनलोड किए हुए candles का पुनः हिसाब करता है, नया live data नहीं लाता।
- 1m और 5m डेटा के लिए प्रति symbol दो candle requests लगेंगी। पाँच जोड़ों पर दस requests हो सकती हैं।
- प्रतिशत शुरुआती technical heuristic score है, प्रमाणित win probability नहीं। इसे backtest के बिना वास्तविक जीत दर न मानें।
- API केवल read-only है; यह Quotex पर ऑटो ट्रेड नहीं लगाता।

A. Cloudflare Worker deploy:
1. https://dash.cloudflare.com/ खोलें और Workers & Pages में जाएँ।
2. Create application > Create Worker चुनें।
3. Worker का नाम रखें, जैसे payasi-otc-pro-api।
4. Deploy के बाद Edit code खोलें।
5. worker.js का पूरा code editor में paste करके Deploy करें।
6. Worker > Settings > Variables and Secrets में जाएँ।
7. Add secret चुनें:
   Name: OTCHARTS_API_KEY
   Value: अपनी OTCharts key
   Save करें। API Key किसी को न भेजें।

B. ऐप चलाएँ:
1. ZIP की सभी फाइलें (index.html, worker.js, manifest.webmanifest, sw.js, icon-192.png, icon-512.png) GitHub Pages repository के root में रखें।
2. GitHub Pages चालू करें।
3. ऐप लिंक Chrome में खोलें।
4. Backend Worker URL में अपना Worker URL डालें, उदाहरण:
   https://payasi-otc-pro-api.<your-subdomain>.workers.dev
5. URL सेव करें और कनेक्शन जाँचें।
6. कनेक्शन ठीक होने पर "कैंडल डेटा लाएँ और विश्लेषण करें" दबाएँ।

यदि API 402/403/429 दे:
- 402: plan/availability समस्या; OTCharts account support से पुष्टि करें।
- 403: Quotex book या instrument आपके plan में उपलब्ध नहीं।
- 429: request quota समाप्त।
- 401: key गलत/revoked या email confirmation बाकी।

API key केवल Worker Secret में रखें, HTML/localStorage में नहीं।
