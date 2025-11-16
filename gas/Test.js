function testContactUs() {
  const data = {
    name: "Euro",
    email: "sorayutheuro@gmail.com",
    message: "pls call me"
  }
  const response = saveContactDataToSheet(data)
  console.log("response", JSON.stringify(response));
}
