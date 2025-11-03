# Quick Start Guide

## Running the Website Locally

### Option 1: Simple HTTP Server (Recommended)
1. Open Terminal/Command Prompt
2. Navigate to the project directory
3. Run one of these commands:

**Python 3:**
```bash
python -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Node.js:**
```bash
npx http-server -p 8000
```

**PHP:**
```bash
php -S localhost:8000
```

4. Open your browser and visit: `http://localhost:8000/public`

### Option 2: Direct File Opening
Simply open `public/index.html` in your web browser (some features may be limited)

## Testing the Website

1. **Browse Menu**: Click "Menu" in navigation or "Order Now" on homepage
2. **Add Items**: Click "Add to Cart" on any dish
3. **View Cart**: Click cart icon in navigation
4. **Checkout**: Click "Proceed to Checkout", fill in details, and place order

## Setting Up Google Sheets (5 minutes)

1. **Create Google Sheet**:
   - Go to https://sheets.google.com
   - Create new spreadsheet
   - Add headers: Order ID, Date/Time, Customer Name, Email, Phone, Address, City, PIN Code, Instructions, Payment, Items, Subtotal, Delivery, Total, Status

2. **Add Apps Script**:
   - Extensions → Apps Script
   - Paste code from `google-apps-script.js`
   - Save (Ctrl+S)

3. **Deploy**:
   - Click "Deploy" → "New deployment"
   - Select "Web app"
   - Execute as: "Me"
   - Who has access: "Anyone"
   - Click "Deploy"
   - Copy the Web App URL

4. **Update Website**:
   - Open `public/js/checkout.js`
   - Find: `const scriptURL = 'YOUR_GOOGLE_APPS_SCRIPT_URL';`
   - Replace with your copied URL (keep quotes)
   - Save

5. **Test**: Place a test order and check your Google Sheet!

## Customization

### Change Prices
Edit `public/js/app.js` → `menuItems` array → `price` values

### Add New Dish
In `public/js/app.js`, add to `menuItems` array:
```javascript
{
    id: 13,
    name: "Your Dish Name",
    category: "curry", // or "biryani", "tandoori", "starter"
    price: 250,
    image: "🍗",
    description: "Your description here",
    popular: false
}
```

### Change Colors
Edit `public/css/style.css` → CSS variables at the top

### Replace Images
Currently using emojis. To use real images:
1. Add images to `public/images/` folder
2. In `menuItems` array, change `image` from emoji to `"images/filename.jpg"`
3. Update CSS `.item-image` to use `background-image` instead of emoji

## Troubleshooting

**Cart not updating?**
- Check browser console (F12) for errors
- Ensure `app.js` loads before other scripts

**Google Sheets not working?**
- Verify Web App URL is correct in `checkout.js`
- Check Apps Script deployment settings
- Orders are also saved in localStorage as backup

**Layout looks broken?**
- Ensure CSS file loads correctly
- Check browser compatibility (Chrome recommended)
- Clear browser cache

## Need Help?

- See `README.md` for detailed documentation
- See `GOOGLE_SHEETS_SETUP.md` for Google Sheets help
- Check browser console (F12) for JavaScript errors

Happy selling! 🍗

