import { ChevronDownIcon, Plus } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns"

import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar"

import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import InputComponent from "../InputComponent";

const items = [
    { label: "Apple", value: "apple" },
    { label: "Banana", value: "banana" },
    { label: "Blueberry", value: "blueberry" },
    { label: "Grapes", value: "grapes" },
    { label: "Pineapple", value: "pineapple" },
]

export default function AddTransactionDialog() {
    const [date, setDate] = useState<Date>()

    return (
        <Dialog>
            <form>
                <DialogTrigger render={
                    <button className="bg-indigo-500 p-2 text-white rounded-md md:w-full">
                        <Plus size={16} className="md:hidden" />
                        <span className="hidden md:block text-xs">+ Adicionar Lançamento</span>
                    </button>}
                />
                <DialogContent className="sm:max-w-sm">

                    <DialogHeader className="text-sm">
                        <DialogTitle>Novo lançamento</DialogTitle>
                        <DialogDescription className="text-xs">
                            Registre uma movimentação no seu fluxo financeiro.
                        </DialogDescription>
                    </DialogHeader>

                    <FieldGroup className="gap-4">

                        <InputComponent
                            label="Descrição"
                            htmlId="description"
                            placeholder="Ex: Conta de luz"
                            type="text"
                        />

                        <InputComponent
                            label="Valor"
                            htmlId="value"
                            placeholder="R$ 0,00"
                            type="number"
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <Field className="gap-1">
                                <FieldLabel htmlFor="account" className="text-[13px]">Conta</FieldLabel>
                                <Select defaultValue={"apple"} id="account" items={items}>
                                    <SelectTrigger size="sm" className="text-xs" >
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Fruits</SelectLabel>
                                            {items.map((item) => (
                                                <SelectItem key={item.value} value={item.value} className="text-xs">
                                                    {item.label}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </Field>

                            <Field className="gap-1">
                                <FieldLabel htmlFor="account" className="text-[13px]">Categoria</FieldLabel>
                                <Select defaultValue={"apple"} id="account" items={items}>
                                    <SelectTrigger size="sm" className="text-xs" >
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Fruits</SelectLabel>
                                            {items.map((item) => (
                                                <SelectItem key={item.value} value={item.value} className="text-xs">
                                                    {item.label}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </Field>

                        </div>

                        <Field className="gap-1">
                            <FieldLabel htmlFor="date" className="text-[13px]">Data</FieldLabel>
                            <Popover>
                                <PopoverTrigger render={<Button variant={"outline"} data-empty={!date} className="text-xs justify-between text-left font-normaldata-[empty=true]:text-muted-foreground">{date ? format(date, "PPP") : <span>Pick a date</span>}<ChevronDownIcon data-icon="inline-end" /></Button>} />
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={date}
                                        onSelect={setDate}
                                        defaultMonth={date}
                                    />
                                </PopoverContent>
                            </Popover>
                        </Field>

                    </FieldGroup>

                    <DialogFooter>
                        <DialogClose render={<Button variant="outline" size="sm" className="text-xs">Cancelar</Button>} />
                        <Button type="submit" size="sm" className="text-xs">Salvar Lançamento</Button>
                    </DialogFooter>

                </DialogContent>
            </form>
        </Dialog>
    )
}
