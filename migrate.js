const mongoose = require('mongoose');
const { cloudinary } = require('./cloudConfig.js'); 
const Listing = require('./models/listing'); 

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/havenly')
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((err) => {
        console.log("MongoDB connection error:", err);
    });

async function migrateUnsplashImages() {
    const listings = await Listing.find({});

    for (let listing of listings) {
        const unsplashUrl = listing.image.url;
        try {
            const result = await cloudinary.uploader.upload(unsplashUrl, {
                folder: "havenly_DEV" // Cloudinary folder
            });

            // Update listing with Cloudinary image
            listing.image.url = result.secure_url;
            listing.image.filename = result.public_id;
            await listing.save();

            console.log(`Migrated: ${listing._id}`);
        } catch (err) {
            console.error(`Failed to migrate ${listing._id}:`, err.message);
        }
    }

    console.log("Migration completed");
    mongoose.connection.close();
}

migrateUnsplashImages();
