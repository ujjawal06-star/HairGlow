import mongoose from "mongoose";

mongoose.connection.on("connected", () => console.log("db connect!"));
mongoose.connection.on("error", (err) =>
  console.error("MongoDB connection error:", err.message)
);
mongoose.connection.on("disconnected", () =>
  console.warn("MongoDB disconnected.")
);

if (!process.env.MONGODB_URI) {
  console.error("Missing MONGODB_URI environment variable.");
} else {
  mongoose.connect(process.env.MONGODB_URI).catch((err) => {
    console.error("Initial MongoDB connection failed:", err.message);
  });
}
