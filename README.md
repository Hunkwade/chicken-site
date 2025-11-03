# Masala Chicken - E-Commerce Website

A modern, fully functional static e-commerce website for selling Indian-style chicken dishes. Features include shopping cart, checkout, order management, and Google Sheets integration.

## Features

- 🛒 **Shopping Cart**: Add, remove, and update items
- 📱 **Responsive Design**: Works on all devices (mobile, tablet, desktop)
- 🎨 **Modern Indian Design**: Beautiful color scheme inspired by Indian cuisine
- 📋 **Order Management**: Orders automatically sent to Google Sheets
- 🔍 **Product Filtering**: Filter menu by category (Curry, Biryani, Tandoori, Starters)
- 💾 **Local Storage**: Cart persists across page refreshes
- 🎯 **Product Details**: Detailed product pages with related items
- 📞 **Contact Form**: Customer inquiry form
- ℹ️ **About Page**: Information about the business

## Website Structure

```
public/
├── index.html          # Homepage
├── menu.html          # Full menu page
├── product-detail.html # Individual product page
├── cart.html          # Shopping cart
├── checkout.html      # Checkout page
├── about.html         # About us page
├── contact.html       # Contact page
├── css/
│   └── style.css      # Main stylesheet
└── js/
    ├── app.js         # Core functionality & cart management
    ├── menu.js        # Menu page logic
    ├── cart.js        # Cart page logic
    ├── product-detail.js # Product detail page
    ├── checkout.js    # Checkout & Google Sheets integration
    └── contact.js     # Contact form handling
```

## Menu Items

The website includes 12 delicious chicken dishes:
- Butter Chicken
- Chicken Biryani
- Tandoori Chicken
- Chicken Tikka Masala
- Chicken Curry
- Chicken Korma
- Hyderabadi Biryani
- Chicken Tikka
- Chicken 65
- Chicken Vindaloo
- Reshmi Chicken Tikka
- Chicken Do Pyaza

## Getting Started

1. **Open the website**: Simply open `public/index.html` in your web browser
   - Or use a local server (recommended): `python -m http.server 8000` then visit `http://localhost:8000/public`

2. **Set up Google Sheets Integration** (Optional but recommended):
   - Follow the instructions in `GOOGLE_SHEETS_SETUP.md`
   - This allows orders to be automatically saved to Google Sheets

3. **Customize**:
   - Edit `public/js/app.js` to modify menu items, prices, or add new dishes
   - Edit `public/css/style.css` to change colors, fonts, or styling
   - Replace emoji images with actual food images if desired

## How to Use

### For Customers:
1. Browse the menu on the homepage or visit the full menu page
2. Click on any item to see details
3. Add items to cart
4. Review cart and proceed to checkout
5. Fill in delivery information
6. Place order (automatically saved to Google Sheets)

### For Admins:
1. Set up Google Sheets integration (see `GOOGLE_SHEETS_SETUP.md`)
2. All orders will appear in your Google Sheet automatically
3. Orders are also stored in browser localStorage as backup

## Customization

### Changing Prices:
Edit the `menuItems` array in `public/js/app.js`

### Adding New Items:
Add a new object to the `menuItems` array:
```javascript
{
    id: 13,
    name: "New Dish Name",
    category: "curry", // or "biryani", "tandoori", "starter"
    price: 250,
    image: "🍗",
    description: "Description of the dish",
    popular: false
}
```

### Changing Colors:
Edit the CSS variables in `public/css/style.css`:
```css
:root {
    --primary-color: #FF6B35;  /* Main orange color */
    --secondary-color: #F7931E; /* Secondary orange */
    --accent-color: #FFD23F;    /* Yellow accent */
}
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Technologies Used

- HTML5
- CSS3 (with CSS Grid and Flexbox)
- Vanilla JavaScript (no frameworks required)
- Google Apps Script (for Google Sheets integration)
- Font Awesome (for icons)

## Notes

- This is a static website - no backend server required
- All data is stored in browser localStorage by default
- For production use, consider adding proper authentication and security measures
- Google Sheets integration requires setting up Google Apps Script (see setup guide)

## License

Free to use and modify for your business.

## Support

For issues or questions about Google Sheets integration, refer to `GOOGLE_SHEETS_SETUP.md`.

---

Made with ❤️ for authentic Indian chicken cuisine

