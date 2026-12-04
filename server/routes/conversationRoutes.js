const router = require("express").Router();
const { getConversations, createConversation, createGroup, markAsRead } = require("../controllers/conversationController");
const protect = require("../middleware/authMiddleware");

router.route("/").get(protect, getConversations).post(protect, createConversation);
router.post("/group", protect, createGroup);
router.post("/:id/read", protect, markAsRead);

module.exports = router;