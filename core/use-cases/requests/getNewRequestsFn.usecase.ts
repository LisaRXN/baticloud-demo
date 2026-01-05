import { InMemoryRequestRepository } from '@/core/infrastructure/in-memory/in-memory-request.repository';
import { GetNewRequests } from './GetNewRequests.usecase';

export async function getNewRequestsFn() {

    const repository = new InMemoryRequestRepository();
    const usecase = new GetNewRequests(repository);
    return await usecase.execute() 

}