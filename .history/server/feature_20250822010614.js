const cloudinary = require("cloudinary").v2;
const uuid = require("uuid").v4;

const uploadCloundinary = (file, folder = "uploads", resource_type = "auto") => {
  return new Promise((resolve, reject) => {
    if (!file || !file.buffer) {
      return reject(new Error("File is undefined or missing buffer"));
    }

    const public_id = uuid();

    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type,
        public_id,
      },
      (error, result) => {   // ✅ correct order
        if (error) {
          return reject(new Error("File failed to upload: " + error.message));
        }
        return resolve(result.secure_url); // ✅ return just the URL
      }
    );

    stream.end(file.buffer); // ✅ send buffer
  });
};

module.exports = uploadCloundinary;
