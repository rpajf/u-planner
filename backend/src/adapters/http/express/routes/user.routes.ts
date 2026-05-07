import { Router } from "express";

import type { UserService } from "@core/services/user.service";

export function userRouter(service: UserService) {
  const router = Router();

  router.post("/", async (req, res) => {
    const user = await service.create(req.body);
    console.log("created user", user);
    res.status(201).json(user);
  });

  return router;
}
