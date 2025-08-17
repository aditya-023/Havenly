const mongoose = require("mongoose");
const initData = require("./data.js");
const  Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/havenly";

main ()
 .then(() => {
    console.log("connected to DB");
 })
 .catch((err) => {
    console.log(err);
 });

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data= initData.data.map((doc) => ({
    ...doc,
    image: {
      filename: doc.image.filename,
      url: doc.image.url,
    },
    owner: "687f35314c7722b7c8e358b7",    
    }));
    await Listing.insertMany(initData.data);
    console.log("data was initaialised");
}

initDB();