const mongoose = require('mongoose');
const mongoURI = "mongodb+srv://subha:12341234@cluster0.civs7qd.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const connectToMongo = async () => {
    try {
        mongoose.set('autoIndex', false);

        await mongoose.connect(mongoURI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 30000, // 30 sec
            socketTimeoutMS: 45000 // 45 sec
        });
        
        console.log("Connected to mongo successfully");
    } catch (err) {
        console.error("MongoDB connection error:", err);
    }
};

module.exports = connectToMongo;


// const mongoose = require('mongoose');

// const mongoURI = "mongodb+srv://Garvit_Batra:!Ramprakash123@cluster0.eklye.mongodb.net/Face_Recognition?retryWrites=true&w=majority";

// const connectToMongo = async () => {
//     try {
//         await mongoose.connect(mongoURI, {
//             useNewUrlParser: true,
//             useUnifiedTopology: true,
//             serverSelectionTimeoutMS: 30000
//         });
//         console.log("Connected to MongoDB Atlas successfully");

//         // Optional: keep this if you still want to avoid command buffering
//         mongoose.set('bufferCommands', false);
//         mongoose.set('autoIndex', false);
//     } catch (err) {
//         console.error("MongoDB connection error:", err);
//         process.exit(1);
//     }
// };

// module.exports = connectToMongo;
