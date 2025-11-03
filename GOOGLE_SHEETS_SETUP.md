# Google Sheets Integration Setup Guide

This guide will help you set up Google Sheets to receive order information from your e-commerce website.

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Masala Chicken Orders"
4. In the first row, add these column headers:
   - Order ID
   - Date/Time
   - Customer Name
   - Email
   - Phone
   - Address
   - City
   - PIN Code
   - Delivery Instructions
   - Payment Method
   - Items (JSON)
   - Subtotal
   - Delivery Charges
   - Total Amount
   - Status

## Step 2: Create Google Apps Script

1. In your Google Sheet, click on **Extensions** → **Apps Script**
2. Delete any default code
3. Copy and paste the following code:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // Format items as readable string
    const itemsString = data.items.map(item => 
      `${item.quantity}x ${item.name} (₹${item.price})`
    ).join('; ');
    
    // Prepare row data
    const row = [
      data.orderId || 'N/A',
      new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.address || '',
      data.city || '',
      data.pincode || '',
      data.instructions || '',
      data.payment || '',
      itemsString,
      data.subtotal || 0,
      data.delivery || 50,
      data.total || 0,
      'New Order'
    ];
    
    // Append row to sheet
    sheet.appendRow(row);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'Order received successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput('Masala Chicken Order API is running!')
    .setMimeType(ContentService.MimeType.TEXT);
}
```

4. Click **Save** (💾) and give your project a name like "Masala Chicken Orders API"

## Step 3: Deploy as Web App

1. Click on **Deploy** → **New deployment**
2. Click the gear icon (⚙️) next to "Select type"
3. Choose **Web app**
4. Set the following:
   - **Description**: Masala Chicken Orders API
   - **Execute as**: Me
   - **Who has access**: Anyone (or "Anyone with Google account" if you want some security)
5. Click **Deploy**
6. Authorize the app (click "Authorize access" and follow the prompts)
7. Copy the **Web App URL** - this is your script URL

## Step 4: Update Your Website

1. Open `public/js/checkout.js`
2. Find the line: `const scriptURL = 'YOUR_GOOGLE_APPS_SCRIPT_URL';`
3. Replace `'YOUR_GOOGLE_APPS_SCRIPT_URL'` with your copied Web App URL (include quotes)
4. Save the file

## Step 5: Test the Integration

1. Open your website in a browser
2. Add items to cart
3. Complete a test order
4. Check your Google Sheet - the order should appear automatically!

## Optional: Set Up Email Notifications

If you want to receive email notifications for new orders, add this code to your Apps Script (before the `doPost` function ends):

```javascript
// Send email notification
const emailBody = `
New Order Received!

Order ID: ${data.orderId}
Customer: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Total: ₹${data.total}

Items:
${itemsString}

Address: ${data.address}, ${data.city} - ${data.pincode}
`;

MailApp.sendEmail({
  to: 'your-email@gmail.com', // Replace with your email
  subject: `New Order: ${data.orderId}`,
  body: emailBody
});
```

## Troubleshooting

- **Orders not appearing**: Check that the Web App is deployed and the URL is correct
- **Permission errors**: Make sure you set "Who has access" to "Anyone" or authorized properly
- **CORS errors**: The code uses `no-cors` mode, so errors won't show in console but orders should still be saved
- **Check browser console**: Open Developer Tools (F12) to see any JavaScript errors

## Security Note

For production use, consider:
- Setting up proper authentication
- Using OAuth instead of allowing "Anyone" access
- Validating and sanitizing input data
- Adding rate limiting

For local testing, the current setup works well and orders are also stored in browser localStorage as a backup.

