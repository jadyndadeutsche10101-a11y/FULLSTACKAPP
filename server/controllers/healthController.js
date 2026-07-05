export function healthCheck(req, res) {
  res.status(200).json({
    success: true,
    service: 'StudySprint Pro API',
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
}

