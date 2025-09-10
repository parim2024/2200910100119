import dotenv from "dotenv";




dotenv.config(); 




const tokenValidator = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  
  if (!authHeader) {
    return res.status(400).json({ message: "there is not token" });
  }

  const token = authHeader.split(" ")[1]; 
  if (token !== process.env.ACCESS_TOKEN) {
    return res.status(403).json({ message: "Invalid token , try again pls" });
  }

  next(); 
};

export default tokenValidator;
