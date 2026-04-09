# La Conciergerie A&C - Website

Static single-page website for La Conciergerie A&C, a Birmingham-based property & lifestyle management service.

## Run Locally

Serve the project root with any static file server:

```bash
npx serve .
```

Or use VS Code's **Live Server** extension — right-click `index.html` > "Open with Live Server".

## Deploy

### Netlify

1. Push this repo to GitHub/GitLab.
2. Connect it in Netlify — it auto-detects `netlify.toml`.
3. The contact form works automatically via Netlify Forms.

Or drag-and-drop the project folder into [Netlify Drop](https://app.netlify.com/drop).

### GitHub Pages

1. Push to GitHub.
2. Go to **Settings > Pages** and set source to the `main` branch, root folder.
3. **Note:** Netlify Forms won't work on GitHub Pages. Switch the form to [Formspree](https://formspree.io):
   - Sign up at formspree.io and create a form.
   - Change `<form>` tag to: `<form action="https://formspree.io/f/YOUR_ID" method="POST">`.
   - Remove `data-netlify` and `netlify-honeypot` attributes.

## Replace Placeholder Images

The site uses CSS gradient placeholders. Drop real images into these paths:

| Path | Recommended Size | Used In |
|------|-----------------|---------|
| `images/hero/hero-1.jpg` | 1920 x 1080 | Hero carousel slide 1 |
| `images/hero/hero-2.jpg` | 1920 x 1080 | Hero carousel slide 2 |
| `images/hero/hero-3.jpg` | 1920 x 1080 | Hero carousel slide 3 |
| `images/services/repairs.jpg` | 845 x 684 | Repairs & Maintenance card |
| `images/services/property-management.jpg` | 845 x 684 | Property Management card |
| `images/services/airbnb.jpg` | 845 x 684 | Conciergerie Airbnb card |
| `images/services/conciergerie-luxe.jpg` | 845 x 684 | Conciergerie de Luxe card |
| `images/services/cleaning.jpg` | 845 x 684 | Cleaning Services card |
| `images/services/private-assistance.jpg` | 845 x 684 | Private Assistance card |
| `images/clients/airbnb-owners.jpg` | 845 x 684 | Airbnb & Property Owners card |
| `images/clients/professionals.jpg` | 845 x 684 | Busy Professionals card |
| `images/clients/international.jpg` | 845 x 684 | International Clients card |
| `images/favicon.png` | 32 x 32 | Browser tab favicon |

## Customize Colors

Edit the CSS custom properties at the top of `css/style.css`:

```css
:root {
  --color-primary: #1a1a2e;      /* Dark navy — header, footer, overlays */
  --color-accent: #c9a84c;       /* Gold — buttons, highlights */
  --color-whatsapp: #25D366;     /* WhatsApp green */
  --color-bg: #ffffff;           /* Main background */
  --color-bg-alt: #f8f9fa;      /* Alternating section background */
  --color-text: #333333;         /* Body text */
}
```

## Add Multi-Language Support

To add Google Translate, insert this before `</body>` in `index.html`:

```html
<div id="google_translate_element" style="position:fixed;top:80px;right:20px;z-index:999;"></div>
<script>
  function googleTranslateElementInit() {
    new google.translate.TranslateElement({
      pageLanguage: 'en',
      includedLanguages: 'ar,zh-CN,nl,en,fr,de,it,pt,ru,es'
    }, 'google_translate_element');
  }
</script>
<script src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>
```
