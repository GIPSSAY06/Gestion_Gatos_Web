const Category = require("../model/Category.model");

exports.getAll = async (userId)=>{
    return await Category.find({user:userId});
}


exports.create = async (name, userId)=>{
    const category = new Category({ name, user:userId });
    return await category.save();
}
