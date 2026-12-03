import { useState } from "react";
import { FolderKanban, LayoutDashboard, Menu, ReceiptText, Wallet } from "lucide-react";

import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Link } from "react-router";

export default function NavMenuDialog() {
    const [value, setValue] = useState("");

    const links = [
        { to: "/", label: "Resumo", icon: LayoutDashboard },
        { to: "/statement", label: "Movimentações", icon: ReceiptText },
        { to: "/accounts", label: "Contas", icon: Wallet },
        { to: "/categories", label: "Categorias", icon: FolderKanban },
    ];

    return (
        <NavigationMenu value={value} onValueChange={setValue}>
            <NavigationMenuList>
                <NavigationMenuItem value="main">
                    <NavigationMenuTrigger>
                        <Menu size={16} />
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid grid-cols-2 gap-4 text-neutral-600 text-xs">
                            {links.map(({ to, label, icon: Icon }) => (
                                <NavigationMenuLink
                                    key={to}
                                    render={<Link to={to} />}
                                    onClick={() => setValue("")}
                                >
                                    <Icon />
                                    {label}
                                </NavigationMenuLink>
                            ))}
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
    );
}