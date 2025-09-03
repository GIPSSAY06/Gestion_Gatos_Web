const router = require("express").Router();
const categoryController = require("../controller/category.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.use(authMiddleware);


//router.post("/",authMiddleware,categoryController.create);

router.post("/",categoryController.create);
router.get("/",categoryController.getAll);


module.exports = router;