import { useEffect, useState, type FormEvent } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Category, CategoryType } from "@/@types/Categories";

interface CategoryDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    category: Category | null;
    onSave: (data: { name: string; type: CategoryType }) => void;
    onDelete: () => void;
}

export default function CategoryDialog({ open, onOpenChange, category, onSave, onDelete }: CategoryDialogProps) {
    const [name, setName] = useState("");
    const [type, setType] = useState<CategoryType>("despesa");

    const isEditing = category !== null;

    useEffect(() => {
        if (open) {
            setName(category?.name ?? "");
            setType(category?.type ?? "despesa");
        }
    }, [open, category]);

    function handleSubmit(event: FormEvent) {
        event.preventDefault();

        const trimmed = name.trim();
        if (!trimmed) return;

        onSave({ name: trimmed, type });
        onOpenChange(false);
    }

    function handleDelete() {
        onDelete();
        onOpenChange(false);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="text-indigo-500">
                        {isEditing ? "Editar categoria" : "Nova categoria"}
                    </DialogTitle>
                    <DialogDescription className="text-xs">
                        {isEditing
                            ? "Altere o nome ou remova esta categoria."
                            : "Dê um nome e escolha se é uma despesa ou uma receita."}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    <div className="flex flex-col gap-2">
                        <Label htmlFor="category-name" className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold">
                            Nome
                        </Label>
                        <Input
                            id="category-name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="Ex: Moradia"
                            autoFocus
                        />
                    </div>

                    {!isEditing && (
                        <div className="flex flex-col gap-2">
                            <Label className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold">
                                Tipo
                            </Label>
                            <div className="grid grid-cols-2 gap-2">
                                <Button
                                    type="button"
                                    variant={type === "despesa" ? "default" : "outline"}
                                    onClick={() => setType("despesa")}
                                    className={type === "despesa" ? "bg-indigo-500 text-white hover:bg-indigo-600" : ""}
                                >
                                    Despesa
                                </Button>
                                <Button
                                    type="button"
                                    variant={type === "receita" ? "default" : "outline"}
                                    onClick={() => setType("receita")}
                                    className={type === "receita" ? "bg-indigo-500 text-white hover:bg-indigo-600" : ""}
                                >
                                    Receita
                                </Button>
                            </div>
                        </div>
                    )}

                    <DialogFooter className="gap-2">
                        {isEditing && (
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={handleDelete}
                                className="text-red-600 hover:text-red-600 sm:mr-auto"
                            >
                                <Trash2 size={16} />
                                Excluir
                            </Button>
                        )}

                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                            Cancelar
                        </Button>

                        <Button type="submit" className="bg-indigo-500 text-white hover:bg-indigo-600">
                            Salvar
                        </Button>
                    </DialogFooter>

                </form>
            </DialogContent>
        </Dialog>
    )
}