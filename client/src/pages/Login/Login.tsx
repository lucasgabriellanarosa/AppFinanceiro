import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import AuthLayout from "@/components/Auth/AuthLayout";
import PasswordInput from "@/components/Auth/PasswordInput";
import { useContext, useState } from "react";
import { toast } from "@/components/ui/toast";
import axios from "axios";

import { AuthContext } from "@/contexts/AuthContext";

export default function Login() {
  const navigate = useNavigate();

  const { setUser } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmitLoginForm = async (
    e: React.SubmitEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    if (email == "" || password == "") {
      toast.add({
        type: "destructive",
        description: "Todas as informações devem ser preenchidas!",
      });

      return;
    }

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/login`,
        { email, password },
        {
          withCredentials: true,
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (res.status == 200) {
        setUser(res.data);
        navigate("/");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.add({
          type: "destructive",
          description: error.response?.data?.error || "Erro ao realizar login!",
        });
      }
    }
  };

  return (
    <AuthLayout>
      <header className="flex flex-col gap-1">
        <h2 className="uppercase tracking-wider text-[11px] text-neutral-400 font-bold">
          ACESSO
        </h2>
        <span className="text-2xl font-semibold text-indigo-500">Entrar</span>
        <p className="text-xs text-neutral-600">
          Acesse sua conta para continuar organizando suas finanças.
        </p>
      </header>

      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => handleSubmitLoginForm(e)}
      >
        <div className="flex flex-col gap-2">
          <Label
            htmlFor="email"
            className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold"
          >
            E-mail
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="voce@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label
            htmlFor="password"
            className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold"
          >
            Senha
          </Label>
          <PasswordInput
            id="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </div>

        <a href="#" className="text-xs font-medium text-indigo-500 self-end">
          Esqueci minha senha
        </a>

        <Button
          type="submit"
          className="bg-indigo-500 text-white hover:bg-indigo-600"
        >
          Entrar
        </Button>
      </form>

      <div className="flex flex-row items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-[11px] uppercase tracking-wider text-neutral-400">
          ou
        </span>
        <Separator className="flex-1" />
      </div>

      <Button type="button" variant="outline">
        Continuar com Google
      </Button>

      <p className="text-center text-xs text-neutral-600">
        Não tem uma conta?{" "}
        <Link to="/register" className="font-medium text-indigo-500">
          Criar conta
        </Link>
      </p>
    </AuthLayout>
  );
}
