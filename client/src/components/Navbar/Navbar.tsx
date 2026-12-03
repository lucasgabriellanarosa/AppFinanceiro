import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AddTransactionDialog from "./AddTransactionDialog";
import { SidebarTrigger } from "../ui/sidebar";

export default function Navbar() {
    return (
        <nav className="flex flex-row justify-between items-center px-4 py-2 border-b border-gray-200 bg-slate-50 sticky top-0 z-50 
            md:hidden">

            <div className="flex flex-row items-center gap-2">
                <Avatar>
                    <AvatarImage
                        src="https://github.com/shadcn.png"
                        alt="@shadcn"
                        className="grayscale"
                    />
                    <AvatarFallback>CN</AvatarFallback>
                </Avatar>

                <span>Lucas</span>
            </div>

            <div className="flex flex-row items-center gap-2">

                <AddTransactionDialog />
                <SidebarTrigger />
                
            </div>
        </nav>
    )
}