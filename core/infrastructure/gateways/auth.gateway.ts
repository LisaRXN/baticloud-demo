import { Login } from "@/core/use-cases/auth/Login.usecase";
import { InMemoryAuthRepository } from "../in-memory/in-memory-auth.repository";
import { Logout } from "@/core/use-cases/auth/Logout.usecase";

const repository = new InMemoryAuthRepository();

export async function loginFn(email: string, password: string) {
  const usecase = new Login(repository);
  return await usecase.execute(email, password);

}

export async function logoutFn() {
  const usecase = new Logout(repository);
  return await usecase.execute();

}
