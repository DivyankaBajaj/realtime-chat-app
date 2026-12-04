const router = require("express").Router();
const { getMessages, sendMessage, uploadImage } = require("../controllers/messageController");
const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

router.get("/:conversationId", protect, getMessages);
router.post("/", protect, sendMessage);
router.post("/upload", protect, upload.single("image"), uploadImage);

module.exports = router;