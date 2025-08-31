import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";

export function uploadBufferToCloudinary(buffer, options = {}) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: "image",
        // Recommended: keep a stable public_id so old versions auto-invalidate
        // and client always gets a new versioned URL.
        // You can also add eager transformations if needed later.
        ...options,
      },
      (err, result) => (err ? reject(err) : resolve(result))
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });
}
