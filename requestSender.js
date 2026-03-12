const http = require("http");

http.get("http://localhost:3000/api", (res) => {
let data = "";

if (res.statusCode !== 200) {
    console.log("Request failed with status code:", res.statusCode);
    res.resume();
    return;
}
res.on("data", (chunk) => {
    data += chunk;
});

res.on("end", () => {
    try {
const parsedData = JSON.parse(data);
console.log("Response from API:");
console.log(parsedData);
    } catch (error) {
console.log("Error parsing JSON:", error.message);
    }
});
}).on("error", (err) => {
console.log("Error:", err.message);
});