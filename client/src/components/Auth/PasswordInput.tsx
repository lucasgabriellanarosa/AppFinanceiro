import { useState, type ComponentProps } from "react";
import { Input } from "@/components/ui/input";

export default function PasswordInput(props: Omit<ComponentProps<typeof Input>, "type">) {
    const [visible, setVisible] = useState(false);

    return (
        <div className="relative">
            <Input {...props} type={visible ? "text" : "password"} className="pr-10" />

            <button
                type="button"
                onClick={() => setVisible((v) => !v)}
                aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
            />
        </div>
    )
}