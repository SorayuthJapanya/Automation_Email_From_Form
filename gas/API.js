/**
 * Main entry for Get requests
 */

function doPost(e) {
  const body = e.postData ? JSON.parse(e.postData.contents) : {}

  // call send data function
  const data = body.contectData;
  const reponse = saveContactDataToSheet(data)
  return sendJSON({ reponse })

}

function sendJSON(jsonReponse) {
  return ContentService.createTextOutput(JSON.stringify(jsonReponse)).setMimeType(ContentService.MimeType.JSON)
}