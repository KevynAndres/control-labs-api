import type { Request, Response } from 'express';
import { roomService } from '../services/room.service';

export class RoomController {
  static async search(_req: Request, res: Response): Promise<void> {
    const filters = res.locals.query;
    const data = await roomService.search(filters);
    res.json({ success: true, data });
  }

  static async getById(_req: Request, res: Response): Promise<void> {
    const id = res.locals.id;
    const data = await roomService.getById(id);
    res.json({ success: true, data });
  }

  static async create(_req: Request, res: Response): Promise<void> {
    const input = res.locals.body;
    const data = await roomService.create(input);
    res.status(201).json({ success: true, data });
  }

  static async update(_req: Request, res: Response): Promise<void> {
    const id = res.locals.id;
    const input = res.locals.body;
    const data = await roomService.update(id, input);
    res.json({ success: true, data });
  }

  static async remove(_req: Request, res: Response): Promise<void> {
    const id = res.locals.id;
    await roomService.remove(id);
    res.sendStatus(204);
  }
}
