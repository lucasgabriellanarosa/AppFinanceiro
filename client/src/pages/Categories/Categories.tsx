import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import CategoryGroup from "./components/CategoryGroup";
import CategoryDialog from "./components/CategoryDialog";
import type { Category } from "@/@types/Categories";
import axios from "axios";

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);

  function openCreate() {
    setEditing(null);
    setDialogOpen(true);
  }

  function openEdit(category: Category) {
    setEditing(category);
    setDialogOpen(true);
  }

  const handleSave = (category: Category) => {
    if (editing) {
      handleEditCategorie(category);
      return;
    }

    handleCreateCategorie(category);
  };

  const handleGetUserCategories = async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/categories`, {
      withCredentials: true,
    });

    if (res.status != 200) return;

    setCategories(res.data);
  };

  const handleCreateCategorie = async (formData: Category) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/categories/create`,
        formData,
        {
          withCredentials: true,
        },
      );

      if (res.status == 201) {
        handleGetUserCategories();
      }
    } catch (error) {
      console.log(error);
      return;
    }
  };

  const handleEditCategorie = async (formData: Category) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/categories/edit/${formData.id}`,
        formData,
        {
          withCredentials: true,
        },
      );

      if (res.status == 201) {
        handleGetUserCategories();
      }
    } catch (error) {
      console.log(error);
      return;
    }
  };

  const handleDeleteCategorie = async (category_id: string) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/categories/delete/${category_id}`,
        {category_id},
        {
          withCredentials: true,
        },
      );

      if (res.status == 201) {
        handleGetUserCategories();
      }
    } catch (error) {
      console.log(error);
      return;
    }
  };

  useEffect(() => {
    handleGetUserCategories();
  }, []);

  return (
    <>
      <header className="flex flex-col gap-1">
        <h2 className="uppercase tracking-wider text-[11px] text-neutral-400 font-bold">
          ORGANIZAÇÃO
        </h2>
        <span className="text-base font-semibold text-indigo-500">
          Categorias
        </span>
        <p className="text-xs text-neutral-600">
          Crie uma estrutura simples para entender seus hábitos.
        </p>
      </header>

      <Button
        onClick={openCreate}
        className="bg-indigo-500 text-white text-xs font-semibold uppercase tracking-wider w-fit flex flex-row justify-center items-center"
        size={"sm"}
      >
        <Plus style={{ width: "14px", height: "14px" }} />
        Nova categoria
      </Button>

      <div className="flex flex-col gap-2">
        <CategoryGroup
          type="expense"
          categories={categories.filter((c) => c.type === "expense")}
          onEdit={openEdit}
        />

        <CategoryGroup
          type="income"
          categories={categories.filter((c) => c.type === "income")}
          onEdit={openEdit}
        />
      </div>

      <CategoryDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        category={editing}
        onSave={handleSave}
        onDelete={handleDeleteCategorie}
      />
    </>
  );
}
