import {
  deleteCategorieQuerie,
  insertCategorieQuerie,
  selectAllCategories,
  setCategorieQuerie,
} from "../db/queries/categoriesQueries.js";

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

async function createCategorie(req, res) {
  const user = req.user;
  const formData = req.body;

  // From 'checkFinancialTypeMiddleware'
  const type_id = res.locals.type_id;

  try {
    const queryData = {
      user_id: user.id,
      name: formData.name,
      type_id: type_id,
    };

    const categorie = await insertCategorieQuerie(queryData);
    res.status(201).json(categorie);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Erro ao criar nova categoria." });
  }
}

async function editCategorie(req, res) {
  const user = req.user;
  const formData = req.body;

  try {
    const categorie = await setCategorieQuerie(user.id, formData);
    res.status(201).json(categorie);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Erro ao editar categoria." });
  }
}

async function deleteCategorie(req, res) {
  const user = req.user;
  const formData = req.body;
  
  try {
    const categorie = await deleteCategorieQuerie(formData.category_id, user.id);
    res.status(201).json(categorie);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Erro ao editar categoria." });
  }
}

export { getAllCategories, createCategorie, editCategorie, deleteCategorie };
