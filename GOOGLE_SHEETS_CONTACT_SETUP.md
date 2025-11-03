# Google Sheets Contact Form Integration Setup

This guide will help you set up Google Sheets to receive contact form submissions from your website.

## Step 1: Create a Google Sheet for Contacts

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet (or add a new sheet to your existing orders spreadsheet)
3. Name it "Masala Chicken Contacts" or "Contact Submissions"
4. In the first row, add these column headers:
   - Date/Time
   - Name
   - Email
   - Phone
   - Subject
   - Message
   - Status

## Step 2: Update Google Apps Script

1. In your Google Sheet, click on **Extensions** → **Apps Script**
2. Replace or update your existing code with this code that handles both orders and contacts:

```javascript
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    
    // Check if this is a contact form submission
    if (data.type === 'contact') {
      const contactSheet = spreadsheet.getSheetByName('Contacts') || 
                          spreadsheet.getActiveSheet();
      
      // Prepare contact row data
      const contactRow = [
        data.timestamp || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        data.name || '',
        data.email || '',
        data.phone || '',
        data.subject || '',
        data.message || '',
        'New'
      ];
      
      contactSheet.appendRow(contactRow);
      
      // Optional: Send email notification
      try {
        const emailBody = `
New Contact Form Submission!

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || 'Not provided'}
Subject: ${data.subject}

Message:
${data.message}

Submitted at: ${data.timestamp}
        `;

        MailApp.sendEmail({
          to: 'your-email@gmail.com', // CHANGE THIS TO YOUR EMAIL
          subject: `New Contact: ${data.subject}`,
          body: emailBody
        });
      } catch (emailError) {
        console.log('Email notification failed:', emailError);
      }
      
      return ContentService.createTextOutput(JSON.stringify({
        success: true,
        message: 'Contact form submitted successfully'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Otherwise, handle order submission (existing code)
    const orderSheet = spreadsheet.getSheetByName('Orders') || 
                      spreadsheet.getActiveSheet();
    
    const itemsString = data.items ? data.items.map(item => 
      `${item.quantity}x ${item.name} (₹${item.price})`
    ).join('; ') : '';
    
    const orderRow = [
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
    
    orderSheet.appendRow(orderRow);
    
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
  return ContentService.createTextOutput('Masala Chicken API is running!')
    .setMimeType(ContentService.MimeType.TEXT);
}
```

## Step 3: Deploy or Update Web App

1. If you already have a deployment:
   - Click **Deploy** → **Manage deployments**
   - Click the pencil icon to edit
   - Click **New version** to create a new version
   - Click **Deploy**

2. If this is your first deployment:
   - Click **Deploy** → **New deployment**
   - Click the gear icon next to "Select type"
   - Choose **Web app**
   - Set:
     - **Execute as**: Me
     - **Who has access**: Anyone
   - Click **Deploy**
   - Copy the **Web App URL**

## Step 4: Update Contact.js

1. Open `public/js/contact.js`
2. Find the line: `const scriptURL = 'YOUR_GOOGLE_APPS_SCRIPT_CONTACT_URL';`
3. Replace `'YOUR_GOOGLE_APPS_SCRIPT_CONTACT_URL'` with your Web App URL (the same one you use for orders, or create a separate one)
4. Save the file

**Note**: You can use the same Google Apps Script URL for both orders and contacts, or create separate scripts. The code above handles both types of submissions.

## Step 5: Test the Contact Form

1. Open your website in a browser
2. Go to the Contact page
3. Fill out and submit the contact form
4. Check your Google Sheet - the contact submission should appear automatically!

## Alternative: Separate Sheets Setup

If you prefer separate sheets:

1. Create two separate Google Sheets:
   - One for orders
   - One for contacts
2. Create two separate Google Apps Script deployments:
   - One for orders (update `checkout.js`)
   - One for contacts (update `contact.js`)
3. Use the simpler script code for contacts:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    const row = [
      data.timestamp || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.subject || '',
      data.message || '',
      'New'
    ];
    
    sheet.appendRow(row);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'Contact form submitted successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

## Troubleshooting

- **Submissions not appearing**: Check that the Web App is deployed and the URL is correct
- **Permission errors**: Make sure "Who has access" is set to "Anyone"
- **Wrong sheet**: Make sure the sheet name in the script matches your sheet name, or use `getActiveSheet()`
- **Check browser console**: Open Developer Tools (F12) to see any JavaScript errors

For local testing, submissions are also stored in browser localStorage as a backup.

