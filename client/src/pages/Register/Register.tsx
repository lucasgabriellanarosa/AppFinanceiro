import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AuthLayout from "@/components/Auth/AuthLayout";
import PasswordInput from "@/components/Auth/PasswordInput";
import axios from "axios";
import { useState } from "react";
import { toast } from "@/components/ui/toast";

export default function Register() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    cpf: "",
    password: "",
    confirm_password: "",
  });

  const navigate = useNavigate();

  const handleRegisterSubmit = async (
    e: React.SubmitEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    if (
      user.name == "" ||
      user.email == "" ||
      user.cpf == "" ||
      user.password == ""
    ) {
      toast.add({
        type: "destructive",
        description: "Todas as informações devem ser preenchidas!",
      });

      return;
    }

    if (user.password != user.confirm_password) {
      toast.add({
        type: "warning",
        description: "As senhas devem ser iguais!",
      });
    }

    try {
      axios.post(
        `${import.meta.env.VITE_API_URL}/auth/register`, user
      );

      alert("Usuário criado!")

      navigate("/login");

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
          CRIAR CONTA
        </h2>
        <span className="text-2xl font-semibold text-indigo-500">
          Vamos começar
        </span>
        <p className="text-xs text-neutral-600">
          Leva menos de um minuto para organizar suas finanças.
        </p>
      </header>

      <form
        className="flex flex-col gap-4"
        method="POST"
        onSubmit={(e) => handleRegisterSubmit(e)}
      >
        <div className="flex flex-col gap-2">
          <Label
            htmlFor="name"
            className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold"
          >
            Nome
          </Label>

          <Input
            id="name"
            type="text"
            placeholder="Como podemos te chamar"
            autoComplete="name"
            value={user.name}
            onChange={(e) =>
              setUser((prev) => ({
                ...prev,
                name: e.target.value,
              }))
            }
          />
        </div>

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
            autoComplete="email"
            value={user.email}
            onChange={(e) =>
              setUser((prev) => ({
                ...prev,
                email: e.target.value,
              }))
            }
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label
            htmlFor="cpf"
            className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold"
          >
            CPF
          </Label>
          <Input
            id="cpf"
            type="text"
            placeholder="123"
            value={user.cpf}
            onChange={(e) =>
              setUser((prev) => ({
                ...prev,
                cpf: e.target.value,
              }))
            }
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
            autoComplete="new-password"
            value={user.password}
            onChange={(e) =>
              setUser((prev) => ({
                ...prev,
                password: e.target.value,
              }))
            }
          />
          <p className="text-[11px] text-neutral-400">
            Mínimo de 8 caracteres.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <Label
            htmlFor="confirm_password"
            className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold"
          >
            Confirmar senha
          </Label>
          <PasswordInput
            id="confirm_password"
            placeholder="••••••••"
            autoComplete="new-password"
            value={user.confirm_password}
            onChange={(e) =>
              setUser((prev) => ({
                ...prev,
                confirm_password: e.target.value,
              }))
            }
          />
        </div>

        <Button
          type="submit"
          className="bg-indigo-500 text-white hover:bg-indigo-600"
        >
          Criar conta
        </Button>
      </form>

      <p className="text-center text-xs text-neutral-600">
        Já tem uma conta?{" "}
        <Link to="/login" className="font-medium text-indigo-500">
          Entrar
        </Link>
      </p>
    </AuthLayout>
  );
}
