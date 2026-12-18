import { CategoryModel } from "../models/category.model.js"


export const getCategoryById = async id => {
    return await CategoryModel.findById(id)
}



export const getAllCategories = async () => {
    return await CategoryModel.find()
}
