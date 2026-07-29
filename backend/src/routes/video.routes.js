import { Router } from "express";
import { getVideo, getAllVideos, videoDelete } from "../controller/video.controller.js";
import { uploadVideo } from "../middleware/multer.js";
import { verifyJwt } from "../middleware/auth.middleware.js";
import { fetchdata} from "../controller/user.controller.js";
const route = Router();

// ✅ Upload a video (Protected)
route.post("/getvideo", verifyJwt, uploadVideo.single("video"), getVideo);

// ✅ Get all videos (Protected)
route.get("/getAllVideos", verifyJwt, getAllVideos);

// ✅ Delete a video by ID (Protected)
route.delete("/videoDelete/:id", verifyJwt, videoDelete);

route.get("/fetchdata",fetchdata);

export default route;
