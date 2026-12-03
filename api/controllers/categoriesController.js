import { selectAllCategories } from "../db/queries/categoriesQueries.js";

async function getAllCategories(req, res) {
    try {
        const categories = await selectAllCategories();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: "Erro ao buscar categorias." });
    }
}

export { getAllCategories };