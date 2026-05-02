import type { CreateUserInput } from "@core/types/user";
import type { UserRepository } from "../repositories/user.repository";

export class UserService {
  constructor(private readonly db: UserRepository) {}

  getAll() {
    return this.db.findAll();
  }

  getById(id: string) {
    return this.db.findById(id);
  }

  create(input: CreateUserInput) {
    if (!input.name.trim() || !input.email.trim())
      throw new Error("Name cannot be empty");
    return this.db.create(input);
  }


  delete(id: string) {
    return this.db.delete(id);
  }
}
