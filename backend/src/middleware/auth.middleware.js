import { asyncHandler } from "../utils/aynchandler.js";  
import ApiError  from "../utils/Apierror.js";  
import jwt from "jsonwebtoken";  
import { User } from "../models/model.js";  

export const verifyJwt = asyncHandler(async (req, res, next) => {
  try {
    // ✅ 1. Get token from cookies or Authorization header
    const token =
      req.cookies?.accessToken ||
      req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      throw new ApiError(401, "Unauthorized request");
    }

    // ✅ 2. Verify token
    const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

    // ⚡ CHANGE: Determine correct property in JWT payload
    // Previously you used decodedToken._id, but your token may have `id` instead
    const userId = decodedToken?._id || decodedToken?.id;

    // ✅ 3. Find user by ID and exclude sensitive fields
    const user = await User.findById(userId).select("-password -refreshToken");

    if (!user) {
      throw new ApiError(401, "Invalid user");
    }

    // ✅ 4. Attach user to request object
    req.user = user;

    next();
  } catch (error) {
    // ✅ 5. Provide clear error for frontend
    throw new ApiError(401, error?.message || "Invalid access token");
  }
});
