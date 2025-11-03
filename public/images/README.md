# Product Images Directory

## How to Add Product Images

1. **Add your product images** to this `images` folder
   - Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`
   - Recommended size: 800x600px or larger
   - Recommended aspect ratio: 4:3 or 16:9

2. **Update `public/js/app.js`** - Replace emoji with image paths:
   
   Example:
   ```javascript
   {
       id: 1,
       name: "Butter Chicken",
       category: "curry",
       price: 280,
       image: "images/butter-chicken.jpg",  // Change from "🍗" to image path
       description: "...",
       popular: true
   }
   ```

3. **Image Path Options:**
   - Local: `"images/butter-chicken.jpg"`
   - URL: `"https://example.com/image.jpg"`
   - Relative: `"./images/butter-chicken.jpg"`

4. **Image Naming Convention (Recommended):**
   - Use lowercase with hyphens
   - Example: `butter-chicken.jpg`, `chicken-biryani.jpg`, `tandoori-chicken.jpg`

5. **The system automatically:**
   - Detects if it's an image URL/path vs emoji
   - Falls back to emoji if image fails to load
   - Displays images with proper styling and overlay effects

## Example Image Paths for All Products:

```javascript
Butter Chicken: "images/butter-chicken.jpg"
Chicken Biryani: "images/chicken-biryani.jpg"
Tandoori Chicken: "images/tandoori-chicken.jpg"
Chicken Tikka Masala: "images/chicken-tikka-masala.jpg"
Chicken Curry: "images/chicken-curry.jpg"
Chicken Korma: "images/chicken-korma.jpg"
Chicken Vindaloo: "images/chicken-vindaloo.jpg"
Chicken Wings: "images/chicken-wings.jpg"
Chicken Kabab: "images/chicken-kabab.jpg"
Murg Musallam: "images/murg-musallam.jpg"
```

## Free Stock Image Resources:

- Unsplash: https://unsplash.com/s/photos/indian-chicken-curry
- Pexels: https://www.pexels.com/search/indian%20food/
- Pixabay: https://pixabay.com/images/search/indian%20chicken/

Search terms: "indian chicken curry", "butter chicken", "chicken biryani", "indian food"

