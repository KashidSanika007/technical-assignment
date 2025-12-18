const fs = require("fs");

let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<properties>\n`;

for (let i = 1; i <= 1000; i++) {
  xml += `
  <property>
    <title>Property ${i}</title>
    <price>${1000000 + i * 1000}</price>
    <bedrooms>${(i % 5) + 1}</bedrooms>
    <size>${1000 + i} sqft</size>
    <description>Property number ${i} description</description>
    <photos>
      <photo>/images/img-${(i % 10) + 1}.jpg</photo>
    </photos>
  </property>`;
}

xml += `\n</properties>`;

fs.writeFileSync("properties.xml", xml);
console.log("✅ properties.xml generated with 1000 records");
