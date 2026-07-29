import { Router } from "express";
import { registerUser, login, logout, currentUser ,getuserChannel,addwatcHistory,getWatchHistory} from "../controller/user.controller.js"; // ✅ import currentUser
import { upload } from "../middleware/multer.js";
import { verifyJwt } from "../middleware/auth.middleware.js";


const router = Router();

// ✅ Register route (with avatar + coverImage)
router.post(
  "/register",
  upload.fields([
    { name: "avatar", maxCount: 1 },
    { name: "coverImage", maxCount: 1 },
  ]),
  registerUser
);

// ✅ Auth routes
router.post("/login", login);
router.post("/logout", verifyJwt, logout);

// ✅ Get currently logged-in user
router.get("/current", verifyJwt, currentUser); // 👈 ADD THIS LINE
router.get("/getuserChannel",getuserChannel);

router.post("/add",  verifyJwt, addwatcHistory);
router.get("/getWatchHistory",  verifyJwt, getWatchHistory);




export default router;

