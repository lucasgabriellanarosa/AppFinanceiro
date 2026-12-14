import { getFinancialType } from "../db/queries/typesQueries.js";

export const checkFinancialTypeMiddleware = async (req, res, next) => {
    const formData = req.body;

    try {
        const type = await getFinancialType(formData.type);
        res.locals.type_id = type.id;
        next();
    } catch (error) {
        console.log(error)
        return;       
    }
}