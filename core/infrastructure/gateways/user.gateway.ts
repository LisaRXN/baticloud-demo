import { GetUsers } from "@/core/use-cases/users/get-users/GetUsers.usecase";
// import { HttpUserRepository } from "../http/http-user.repository";
import { InMemoryUserRepository } from "../in-memory/in-memory-user.repository";


// const repository = new HttpUserRepository();
const repository = new InMemoryUserRepository();

export async function getUsersFn({getToken, pageParam}: {getToken: () => Promise<string | null>, pageParam?:string | null }){
    const usecase = new GetUsers(repository)
    return await usecase.execute({getToken, pageParam});

}