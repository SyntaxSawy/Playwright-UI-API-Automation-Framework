const fs = require("fs");
const path = require("path");
const { XMLParser } = require("fast-xml-parser");

const xmlPath = path.join(__dirname, "../../test-data/apiData.xml");

const xmlData = fs.readFileSync(xmlPath, "utf-8");

const parser = new XMLParser();
const apiDataXML = parser.parse(xmlData);

module.exports = apiDataXML;
