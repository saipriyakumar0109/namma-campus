import multer from 'multer'
import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

const receive = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, done) => done(null, ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype)),
}).single('image')

export function readImage(req, res, next) {
  receive(req, res, (error) => {
    if (error) return res.status(400).json({ message: 'Image must be smaller than 5 MB.' })
    next()
  })
}

export function saveImage(file) {
  return new Promise((resolve, reject) => {
    const options = {
      folder: 'namma-campus',
      allowed_formats: ['jpg', 'png', 'webp'],
      transformation: [{ width: 1600, height: 1600, crop: 'limit' }],
    }
    cloudinary.uploader
      .upload_stream(options, (error, result) => (error ? reject(error) : resolve(result.secure_url)))
      .end(file.buffer)
  })
}