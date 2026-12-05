import type { Request, Response } from 'express';
import { userService } from '../services/user.service';

export class UserController {
  static async search(_req: Request, res: Response): Promise<void> {
    const filters = res.locals.query;
    const data = await userService.search(filters);
    res.json({ success: true, data });
  }

  static async getById(_req: Request, res: Response): Promise<void> {
    const id = res.locals.id;
    const data = await userService.getById(id);
    res.json({ success: true, data });
  }

  static async create(_req: Request, res: Response): Promise<void> {
    const input = res.locals.body;
    const data = await userService.create(input);
    res.status(201).json({ success: true, data });
  }

  static async update(_req: Request, res: Response): Promise<void> {
    const id = res.locals.id;
    const input = res.locals.body;
    const data = await userService.update(id, input);
    res.json({ success: true, data });
  }

  static async remove(_req: Request, res: Response): Promise<void> {
    const id = res.locals.id;
    await userService.remove(id);
    res.sendStatus(204);
  }

  static async inactivate(_req: Request, res: Response): Promise<void> {
    const id = res.locals.id;
    const data = await userService.inactivate(id);
    res.json({ success: true, data });
  }
}
