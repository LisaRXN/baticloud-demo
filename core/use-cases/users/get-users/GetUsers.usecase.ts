import { UserRepository, UserResponse } from "@/core/ports/user.repository";

export class GetUsers {
  constructor(private repository: UserRepository) {}

  async execute({
    getToken,
    pageParam = null,
  }: {
    getToken: () => Promise<string | null>;
    pageParam?: string | null;
  }) : Promise<UserResponse> {
    const data = await this.repository.getUsers({ getToken, pageParam });
    return data;
  }
}
