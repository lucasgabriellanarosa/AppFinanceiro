import { CircleCheck, PiggyBank, TrendingUp } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Toaster } from "../ui/toast";
import { useNavigate } from "react-router";

interface AuthLayoutProps {
  children: ReactNode;
}

const highlights = [
  "Categorize despesas automaticamente",
  "Acompanhe entradas e saídas em um só lugar",
  "Relatórios simples, sem planilha",
];

export default function AuthLayout({ children }: AuthLayoutProps) {
  const [isPageLoading, setIsPageLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const cookies = document.cookie;

    if (cookies) {
      const splited_cookies = cookies.split("; ");

      const userCookie = splited_cookies.find((c) => c.startsWith("user="));

      if (userCookie) {
        navigate("/", { replace: true });
      }
    }

    setIsPageLoading(false);
  }, [navigate]);

  if (isPageLoading) {
    return <h1>Carregando...</h1>;
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-2 bg-white">
      <aside className="hidden lg:flex flex-col justify-center bg-indigo-500 p-12 text-white relative overflow-hidden">
        <div className="flex flex-col gap-8 max-w-sm">
          <h1 className="text-3xl font-semibold leading-tight">
            Organize suas finanças em um só lugar.
          </h1>

          <ul className="flex flex-col gap-3">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex flex-row items-start gap-2 text-sm text-indigo-100"
              >
                <CircleCheck size={16} className="mt-0.5 shrink-0 text-white" />
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 rounded-lg bg-white p-4 text-neutral-800 shadow-lg w-fit">
            <div className="flex flex-row items-center gap-2 text-indigo-500">
              <span className="bg-indigo-100 p-1.5 rounded-md">
                <PiggyBank size={18} />
              </span>
              <span className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold">
                Saldo total
              </span>
            </div>

            <span className="text-xl font-semibold">R$ 18.420,55</span>

            <span className="flex flex-row items-center gap-1 text-teal-600 text-xs font-medium">
              <TrendingUp size={14} />
              +12% neste mês
            </span>
          </div>
        </div>
      </aside>

      <main className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12">
        <div className="mx-auto flex w-full max-w-sm flex-col gap-8">
          {children}
        </div>

        <Toaster />
      </main>
    </div>
  );
}
