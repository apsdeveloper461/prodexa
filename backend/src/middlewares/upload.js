import multer from "multer";

const storage = multer.memoryStorage();
const MAX_SIZE = 5 * 1024 * 1024; // 5 MB

function fileFilter(_req, file, cb) {
  const ok = ["image/jpeg", "image/png", "image/webp"].includes(file.mimetype);
  if (!ok) return cb(new Error("Only JPEG/PNG/WEBP allowed"));
  cb(null, true);
}

export const uploadAvatarFile = multer({
  storage,
  fileFilter,
  limits: { fileSize: MAX_SIZE },
}).single("avatar"); // <input name="avatar" />
