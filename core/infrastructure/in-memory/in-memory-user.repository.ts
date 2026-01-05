import { User } from "@/core/domain/entities/user";
import { GetTokenType } from "@/core/ports/customers.repository";
import { UserRepository, UserResponse } from "@/core/ports/user.repository";
import { usersMock } from "@/data/users.mock";

export class InMemoryUserRepository implements UserRepository {
  private users: User[] = [];
  private pageSize: number = 10; // nombre d'utilisateurs par page

  constructor(initalUsers: User[] = usersMock) {
    this.users = [...initalUsers];
  }


  async getUsers({
    getToken,
    pageParam,
  }: {
    getToken: GetTokenType;
    pageParam: string | null;
  }): Promise<UserResponse> {
    const token = await getToken();
    if (!token) {
      throw new Error("No access token available");
    }

    // Pagination
    const startIndex = pageParam ? parseInt(pageParam, 10) : 0;
    const endIndex = startIndex + this.pageSize;
    const pageData = this.users.slice(startIndex, endIndex);

    const nextCursor = endIndex < this.users.length ? String(endIndex) : null;

    return {
      data: pageData,
      nextCursor,
      hasNext: endIndex < this.users.length,
      size: pageData.length,
    };
  }
}
