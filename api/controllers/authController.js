import { createNewUser, getUser } from "../db/queries/authQueries.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

async function GetUser(req, res) {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({ message: "Usuário não autorizado." });
    }

    return res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error });
    return;
  }
}

async function Logout(req, res) {
  console.log("logging out...");
  const user = req.user;

  console.log("User: ", user);

  if (!user) {
    return res.status(401).json({ message: "Usuário não autorizado." });
  }

  try {
    res.clearCookie("user");
    res.status(200).json({ mensagem: "Cookie removido" });
  } catch (error) {}
}

async function RegisterNewUser(req, res) {
  const formData = req.body;

  if (!formData) {
    res
      .status(400)
      .json({ message: "Sem informações enviadas do formulário." });
  }

  if (
    formData.name == "" ||
    formData.email == "" ||
    formData.cpf == "" ||
    formData.password == ""
  ) {
    res
      .status(400)
      .json({ message: "Todas as informações devem ser preenchidas!" });
  }

  if (formData.password != formData.confirm_password) {
    res.status(422).json({ message: "As senhas devem ser iguais!" });
  }

  const hash_password = await bcrypt.hash(formData.password, 1);
  formData.password = hash_password;

  try {
    const new_user = await createNewUser(formData);

    res.status(201).json(new_user);
  } catch (error) {
    console.log(error)
    return res.status(500).json({
      message: "Erro interno do servidor!",
    });
  }
}

async function Login(req, res) {
  if (req.method != "POST") return;

  const { email, password } = req.body;

  if (!email || !password) return;

  try {
    const user = await getUser(email, password);

    if (!user) {
      return res.status(401).json({
        error: "Email não cadastrado!",
      });
    }

    const is_password_right = await bcrypt.compare(password, user.password);

    if (!is_password_right) {
      return res.status(401).json({
        error: "A senha está errada!",
      });
    }

    const userInfo = {
      id: user.id,
      name: user.name,
      email: user.email,
      cpf: user.cpf,
      created_at: user.created_at,
      updated_at: user.updated_at,
    };

    const token = jwt.sign(userInfo, process.env.JWT_SECRET);

    res.cookie("user", token, {
      maxAge: 60 * 60 * 1000,
    });

    return res.status(200).json(userInfo);
  } catch (error) {
    return res.status(500).json({
      message: "Erro interno do servidor!",
    });
  }
}

export { RegisterNewUser, Logout, Login, GetUser };
