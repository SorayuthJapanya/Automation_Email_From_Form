// Gloval Variable
const SHEET_URL = "https://docs.google.com/spreadsheets/d/1VMvftx0OYpGQd-jnHj2mDBHqQgNy8Sa7zHtcxIO8cFs/edit?gid=0#gid=0"
const CONTACTUS_SHEET_NAME = "ContactUs"

function getContactUsTable() {
  const ss = SpreadsheetApp.openByUrl(SHEET_URL);
  const table = ss.getSheetByName(CONTACTUS_SHEET_NAME);
  return table;
}

function saveContactDataToSheet(formData) {
  console.log("Receive data: ", formData)
  try {
    // Chenk data required
    if (!formData.name || !formData.email || !formData.message) return { sucess: false, message: "All feilds are required" }

    // get table
    const contactUsTable = getContactUsTable();
    const now = new Date().toISOString();

    const newContact = [
      formData.name,
      formData.email,
      formData.message,
      now
    ]

    contactUsTable.appendRow(newContact);
    sendEmail(formData);
    return { success: true, message: "Send message successfully!" }

  } catch (error) {
    console.error(error);
    return { success: false, message: "Internal error!!" }
  }
}

function sendEmail(contactData) {
  if (!contactData.name || !contactData.email || !contactData.message) return

  const name = contactData.name
  const receiver = contactData.email
  const message = contactData.message
  const subject = "เราได้รับข้อความจากคุณแล้ว"
  const body = `สวัสดีคุณ ${name} \n\n` +
    `เราได้รับข้อความของคุณแล้ว \n${message} \n\n ขอบคุณที่ติดต่อเรา`


  GmailApp.sendEmail(receiver, subject, body)
}
































