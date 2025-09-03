const authMiddleware = require("../middlewares/auth.middleware");
const router = require("express").Router();
const transactionController = require("../controller/transaction.controller");


router.use(authMiddleware);

router.get("/",transactionController.getAll);
router.get("/category/:categoryId",transactionController.getByCategoryId);
router.get("/date/:date",transactionController.getByDate);
router.get("/income",transactionController.getByIncome);
router.get("/outfow",transactionController.getByOutflow);

router.post("/",transactionController.create);


module.exports = router;