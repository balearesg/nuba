import { ICustomers, ICreateCustomers, IUpdateCustomers, ICustomersFilters, IPagination } from '@balearesg/jad-shared';

export interface ICustomersRepository {
  findById(id: string): Promise<ICustomers | null>;
  findMany(filters: ICustomersFilters, pagination: IPagination): Promise<ICustomers[]>;
  create(data: ICreateCustomers): Promise<ICustomers>;
  update(id: string, data: IUpdateCustomers): Promise<ICustomers>;
  delete(id: string): Promise<void>;
  count(filters: ICustomersFilters): Promise<number>;
}

