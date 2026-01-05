import { AuthRepository, LoginResponse } from "@/core/ports/auth.repository";

export class Login {
  constructor(private repository: AuthRepository) {}

  async execute(
    email: string,
    password: string
  ): Promise<LoginResponse | null> {
    const data = await this.repository.login(email, password);
    if (!data) {
      throw new Error("Les identifiants de connexion sont incorrectes");
    }
    return data;
  }
}
