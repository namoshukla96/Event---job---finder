const cloudinary = require("cloudinary").v2;
const uuid = require("uuid").v4;

const uploadCloundinary = (file, folder = "uploads", resource_type = "auto") => {
  return new Promise((resolve, reject) => {
    if (!file || !file.buffer) {
      return reject(new Error("file is undefined"));
    }

    const public_id = uuid();

    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type, // "image" for avatar, "raw" for pdf, or "auto"
        public_id,
      },
      (error, result) => {
        if (error) {
          return reject(new Error("file failed to upload: " + error.message));
        }
        return resolve(result.secure_url); // ✅ store only the URL in DB
      }
    );

    stream.end(file.buffer);
  });
};

module.exports = uploadCloundinary;
