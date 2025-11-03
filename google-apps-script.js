// Google Apps Script Code
// Copy this code to Google Apps Script (Extensions → Apps Script in Google Sheets)
// This script handles both ORDER submissions and CONTACT form submissions

function doPost(e) {
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const data = JSON.parse(e.postData.contents);
    
    // Check if this is a contact form submission
    if (data.type === 'contact') {
      // Handle contact form submission
      const contactSheet = spreadsheet.getSheetByName('Contacts') || 
                          spreadsheet.getSheetByName('Contact Submissions') ||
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
      
      // Optional: Send email notification for contact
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
    
    // Otherwise, handle order submission
    const orderSheet = spreadsheet.getSheetByName('Orders') || 
                      spreadsheet.getActiveSheet();
    
    // Format items as readable string
    const itemsString = data.items ? data.items.map(item => 
      `${item.quantity}x ${item.name} (₹${item.price})`
    ).join('; ') : '';
    
    // Prepare order row data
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
    
    // Append row to sheet
    orderSheet.appendRow(orderRow);
    
    // Optional: Send email notification for order
    try {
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
${data.instructions ? 'Instructions: ' + data.instructions : ''}

Payment Method: ${data.payment}
      `;

      // Replace with your email address
      MailApp.sendEmail({
        to: 'your-email@gmail.com', // CHANGE THIS TO YOUR EMAIL
        subject: `New Order: ${data.orderId} - ₹${data.total}`,
        body: emailBody
      });
    } catch (emailError) {
      // Continue even if email fails
      console.log('Email notification failed:', emailError);
    }
    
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
  return ContentService.createTextOutput('Masala Chicken API is running! (Supports Orders & Contacts)')
    .setMimeType(ContentService.MimeType.TEXT);
}

