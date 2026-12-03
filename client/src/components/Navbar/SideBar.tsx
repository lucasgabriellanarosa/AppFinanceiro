import {
  FolderKanban,
  LayoutDashboard,
  ReceiptText,
  Wallet,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import AddTransactionDialog from "./AddTransactionDialog";
import { Button } from "../ui/button";
import axios from "axios";
import { useContext } from "react";
import { AuthContext } from "@/contexts/AuthContext";
import { toast } from "../ui/toast";

const links = [
  { to: "/", label: "Resumo", icon: LayoutDashboard },
  { to: "/statement", label: "Movimentações", icon: ReceiptText },
  { to: "/accounts", label: "Contas", icon: Wallet },
  { to: "/categories", label: "Categorias", icon: FolderKanban },
];

export default function AppSidebar() {
  const { pathname } = useLocation();
  const { setOpenMobile } = useSidebar();
  const {setUser} = useContext(AuthContext);
  const navigate = useNavigate();

  const isActive = (to: string) =>
    to === "/" ? pathname === "/" : pathname.startsWith(to);

  const logoutUser = async () => {
    try {

      const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/logout`, {}, {
          withCredentials: true,
      });

      if(res.status === 200){
        setUser(null);
        navigate('/login');
      }

    } catch (error) {
      console.log(error);
      if (axios.isAxiosError(error)) {
        toast.add({
          type: "destructive",
          description: error.response?.data?.error || "Erro ao realizar logout!",
        });
      }
    }
  };

  return (
    <Sidebar>
      <SidebarHeader className="gap-3">
        <div className="hidden md:flex flex-col items-start gap-2">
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
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="min-h-full">
          <div className="hidden md:block mb-2">
            <AddTransactionDialog />
          </div>

          <SidebarGroupLabel className="uppercase tracking-wider text-[11px] text-neutral-400 font-bold">
            Menu
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {links.map(({ to, label, icon: Icon }) => (
                <SidebarMenuItem key={to}>
                  <SidebarMenuButton
                    isActive={isActive(to)}
                    render={
                      <Link to={to} onClick={() => setOpenMobile(false)} />
                    }
                    className="text-xs text-neutral-600 data-active:bg-indigo-100 data-active:text-indigo-600"
                  >
                    <Icon size={16} />
                    <span>{label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>

          <Button
            className="mt-auto tracking-wider font-semibold bg-red-400 border border-red-500
            hover:bg-red-300 hover:font-bold cursor-pointer"
            onClick={() => logoutUser()}
          >
            Logout
          </Button>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
