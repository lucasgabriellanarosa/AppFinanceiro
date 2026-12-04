import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import CategoryGroup from "./components/CategoryGroup";
import CategoryDialog from "./components/CategoryDialog";
import type { Category, CategoryType } from "@/@types/Categories";

import "axios"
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

    function handleSave(data: { name: string; type: CategoryType }) {
        if (editing) {
            setCategories((prev) => prev.map((c) => (c.id === editing.id ? { ...c, ...data } : c)));
            return;
        }

        setCategories((prev) => [...prev, { id: crypto.randomUUID(), amount: 0, ...data }]);
    }

    function handleDelete() {
        if (!editing) return;
        setCategories((prev) => prev.filter((c) => c.id !== editing.id));
    }

    useEffect(() => {
        axios.get(`${import.meta.env.VITE_API_URL}/categories`)
        .then(((res) => {
            console.log(res.data)
            setCategories(res.data)
        }))
    }, [])
    

    return (
        <>

            <header className="flex flex-col gap-1">
                <h2 className="uppercase tracking-wider text-[11px] text-neutral-400 font-bold">ORGANIZAÇÃO</h2>
                <span className="text-base font-semibold text-indigo-500">Categorias</span>
                <p className="text-xs text-neutral-600">Crie uma estrutura simples para entender seus hábitos.</p>
            </header>

            <Button
                onClick={openCreate}
                className="bg-indigo-500 text-white text-xs font-semibold uppercase tracking-wider w-fit flex flex-row justify-center items-center" size={"sm"}>
                <Plus style={{ width: "14px", height: "14px" }} />
                Nova categoria
            </Button>

            <div className="flex flex-col gap-2">

                <CategoryGroup
                    type="despesa"
                    categories={categories.filter((c) => c.type === "despesa")}
                    onEdit={openEdit}
                />

                <CategoryGroup
                    type="receita"
                    categories={categories.filter((c) => c.type === "receita")}
                    onEdit={openEdit}
                />

            </div>

            <CategoryDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                category={editing}
                onSave={handleSave}
                onDelete={handleDelete}
            />

        </>
    )
}