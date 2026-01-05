import { AuthRepository, LoginResponse } from "@/core/ports/auth.repository";

export class Logout {
  constructor(private repository: AuthRepository) {}

  async execute(): Promise<void> {
    await this.repository.logout();
  }
}
