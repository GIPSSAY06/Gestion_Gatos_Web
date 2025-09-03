const transactionService = require("../service/Transaction.service");

exports.getAll = async (req, res, next) => {
    try {
        const transactions = await transactionService.getAll(req.user._id);
        res.json(transactions);
    } catch (error) {
        next(error);
    }
}

exports.getByCategoryId = async (req, res, next) => {
    try {
        const { categoryId } = req.params;
        const transactions = await transactionService.getByCategoryId(req.user._id, categoryId);
        res.json(transactions);
    } catch (error) {
        next(error);
    }
}

exports.getByDate = async (req, res, next) => {
    try {
        const { date } = req.params;
        const transactions = await transactionService.getByDate(req.user._id, date);
        res.json(transactions);
    } catch (error) {
        next(error);
    }
}

exports.getByIncome = async (req, res, next) => {
    try {
        const transactions = await transactionService.getIncome(req.user._id);
        res.json(transactions);
    } catch (error) {
        next(error);
    }
}

exports.getByOutflow = async (req, res, next) => {
    try {
        const transactions = await transactionService.getOutflow(req.user._id);
        res.json(transactions);
    } catch (error) {
        next(error);
    }
}

exports.create = async (req, res, next) => {
    try {
        const transaction = await transactionService.create(req.body, req.user._id);
        res.status(201).json(transaction);
    } catch (error) {
        next(error);
    }
}