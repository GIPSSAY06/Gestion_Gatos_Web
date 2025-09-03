const Transaction = require("../model/Transaction.model");

exports.getAll = async (userId)=>{
    return await Transaction.find({user:userId});

}

// TODO: IMPLEMENTAR FILTROS PARA LOS GASTOS DE FECHA, CATEGORIA Y TIPO
exports.getByCategoryId = async (userId, categoryId)=>{
    return await Transaction.find({userId:userId,category: categoryId});
}
exports.getByDate = async (userId,date)=>{
    return await Transaction.find({user:userId,date})
}

exports.getIncome = async (userId)=>{
    return await Transaction.find({user:userId,type:"ingreso"});
}

exports.getOutflow = async (userId)=>{
    return await  Transaction.find({user:userId,type:"egreso"});
}

exports.create = async (data,userId)=>{
    // data = {amount, date, type, description}
    const transaction = new Transaction({...data, userId});
    return await transaction.save();
}