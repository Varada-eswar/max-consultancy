# Max Consulting Services website

## Run locally (VS Code terminal)
    cd max-consulting
    python -m http.server 8000 --bind 0.0.0.0

- This PC: http://localhost:8000
- Phone / other device on the same Wi-Fi: http://YOUR-PC-IP:8000
  (find the IP with `ipconfig` on Windows, look for IPv4 Address)

You can also just double-click index.html to open it.

## Structure
    index.html         All pages of the site (home, countries, courses, tools)
    css/style.css      Main styles
    css/mobile.css     Phone and small-screen fixes (loaded last)
    js/main.js         Menu, slider, popups, forms, WhatsApp and call buttons
    js/tools.js        GPA converter, loan section, university finder
    js/pages.js        Page switching, country pages, courses, about, India
    data/data.js       Destination list, flag icons, loan partners
    images/            All photos and logos (72 files)

Load order in index.html matters: data.js, main.js, tools.js, pages.js.
Country guide text is inside js/pages.js (search "Study areas" or a country name).

## Receiving leads by email (Web3Forms)
1. Go to https://web3forms.com, enter the email that should receive enquiries, and copy the Access Key they email you.
2. Open js/config.js and replace PASTE_YOUR_ACCESS_KEY_HERE with that key.
3. Every form on the site (callback popup, Contact, Study in India, Book Free Counselling, University Finder, Loan) now emails you each enquiry.
4. The "Request a callback" popup has Gmail and WhatsApp icons: the visitor enters name, email and phone, then taps Email (opens Gmail with a ready message to Info@maxconsultingservices.in) or WhatsApp (opens a chat with 7799799134). It does not use Web3Forms.
Leads can also be viewed in your Web3Forms dashboard. Free plan limits apply.
