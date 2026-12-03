import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

interface InputComponentType {
    label: string,
    type: string,
    htmlId: string,
    placeholder: string
}

export default function InputComponent({label, type, htmlId, placeholder}: InputComponentType) {
    return (
        <Field className="gap-1">
            <FieldLabel htmlFor={htmlId} className="text-[13px]">{label}</FieldLabel>
            <Input type={type} id={htmlId} autoComplete="off" placeholder={placeholder} className="text-xs py-1.5" />
        </Field>
    )
}
