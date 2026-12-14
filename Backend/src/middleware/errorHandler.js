export function notFound(req, res, next) {
  res.status(404).json({ success: false, message: `Route tidak ditemukan: ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Terjadi kesalahan pada server"
  });
}
