U2 YOUTH SOLUTIONS — DEPLOYMENT

1. Upload the contents of this folder to public_html in Hostinger.
2. Confirm u2youthsolutions.com points to that hosting account.
3. Replace stock photography with approved U2YS photography when available.
4. Add the official public contact email to contact.html.
5. CONTACT FORM: assets/js/main.js posts JSON to /api/contact. On Hostinger, create a server-side endpoint (for example PHP) that validates fields, applies rate limiting/CAPTCHA, and sends mail through Hostinger SMTP. Keep SMTP credentials server-side only. Configure SMTP host, port, encryption, username, password/app password, From address and recipient address in server-side environment/configuration — never in JavaScript.
6. Add your verified governance/financial documents to transparency.html as they become available.
7. Submit sitemap.xml in Google Search Console after launch.

BLOG:
All posts live in assets/js/blog-data.js. Add a post object there; stories.html and story.html render from that one data source.

IMAGE CREDITS:
Current development photography is served from Unsplash and should be reviewed/replaced with approved U2YS photography before a major fundraising campaign.
