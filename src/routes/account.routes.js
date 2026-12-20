const express = require("express");

const authMiddleware = require("../middleware/auth.middleware");
const accountController = require("../controllers/account.controller");

const router = express.Router();

// post /api/accounts/
// Create a new account
// Protected Route

router.post(
  "/",
  authMiddleware.authMiddleware,
  accountController.createAccountController,
);

// GET /api/accounts/
// Get all accounts of the logged-in user
// protected route

router.get(
  "/",
  authMiddleware.authMiddleware,
  accountController.getUserAccountsController,
);

// Get /api/accounts/balance/:accountId

router.get(
  "/balance/:accountId",
  authMiddleware.authMiddleware,
  accountController.getAccountBalanceController,
);

module.exports = router;
