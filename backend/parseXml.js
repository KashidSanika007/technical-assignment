const fs = require("fs");
const xml2js = require("xml2js");
const mongoose = require("mongoose");
require("dotenv").config();

const Property = require("./models/Property");

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected for XML Import"));

const parser = new xml2js.Parser();

fs.readFile("properties.xml", (err, data) => {
  if (err) throw err;

  parser.parseString(data, async (err, result) => {
    if (err) throw err;

    const properties = result.properties.property;

    await Property.deleteMany(); // clean old data

    for (const item of properties) {
      await Property.create({
        title: item.title[0],
        price: Number(item.price[0]),
        bedrooms: Number(item.bedrooms[0]),
        size: item.size[0],
        description: item.description[0],
        photos: item.photos[0].photo,
      });
    }

    console.log("✅ XML Data Imported Successfully");
    process.exit();
  });
});
