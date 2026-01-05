import { User } from "../domain/entities/user";
import { GetTokenType } from "./customers.repository";

export interface UserResponse {
  data: User[];
  nextCursor: string | null;
  hasNext: boolean;
  size: number;
}

export interface UserRepository {
  getUsers({
    getToken,
    pageParam,
  }: {
    getToken: GetTokenType;
    pageParam: string | null;
  }): Promise<UserResponse>;

}
