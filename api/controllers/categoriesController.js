import { selectAllCategories } from "../db/queries/categoriesQueries.js";

async function getAllCategories(req, res) {
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: "Usuário não autorizado." });
  }

  try {
    const categories = await selectAllCategories(user.id);
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: "Erro ao buscar categorias." });
  }
}

export { getAllCategories };
