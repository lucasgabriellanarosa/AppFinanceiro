import { Pencil, Tags } from "lucide-react";
import CardContainer from "@/components/CardContainer";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { formatBRL, type Category, type CategoryType } from "@/@types/Categories";

interface CategoryGroupProps {
    type: CategoryType;
    categories: Category[];
    onEdit: (category: Category) => void;
}

const groupStyles: Record<CategoryType, { title: string; badge: string; dot: string }> = {
    despesa: { title: "Despesas", badge: "text-red-600 bg-red-100", dot: "bg-red-500" },
    receita: { title: "Receitas", badge: "text-teal-600 bg-teal-100", dot: "bg-teal-500" },
};

export default function CategoryGroup({ type, categories, onEdit }: CategoryGroupProps) {
    const { title, badge, dot } = groupStyles[type];

    return (
        <CardContainer className="gap-4">

            <div className="flex flex-row items-center gap-2">
                <span className={`rounded-md p-2 ${badge}`}>
                    <Tags size={18} />
                </span>

                <div className="flex flex-col">
                    <h3 className="font-semibold">{title}</h3>
                    <p className="font-light text-[11px] text-neutral-500">{categories.length} categorias ativas</p>
                </div>
            </div>

            <ul className="flex flex-col gap-3">
                {categories.map((category, index) => {
                    const isLast = index === categories.length - 1;

                    return (
                        <li key={category.id} className="flex flex-col gap-3">

                            <div className="flex flex-row items-center justify-between gap-2">
                                <span className={`size-2 rounded-full ${dot}`} />

                                <span className="flex-1 font-medium">{category.name}</span>

                                <span className="text-neutral-600 font-medium">{formatBRL(category.amount)}</span>

                                <Button
                                    variant="ghost"
                                    size="icon"
                                    aria-label={`Editar ${category.name}`}
                                    onClick={() => onEdit(category)}
                                    className="text-neutral-500"
                                >
                                    <Pencil size={16} />
                                </Button>
                            </div>

                            {!isLast && <Separator />}

                        </li>
                    );
                })}
            </ul>

        </CardContainer>
    )
}