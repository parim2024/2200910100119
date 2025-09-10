const logger = (req, res, next) => {
  const logData = {
    time: new Date().toISOString(),
    method: req.method,
    url: req.originalUrl,
   // ip: req.headers['x-forwarded-for'] || req.socket.remoteAddress,
    userAgent: req.get('User-Agent'),
    authorization: req.get('Authorization') || 'there is no Token',
    body: req.body
  };

  console.log(JSON.stringify(logData, null, 2));
  next();
};
export default logger;