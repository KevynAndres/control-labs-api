import type { Request, Response } from 'express';
import { incidentService } from '../services/incident.service';

export class IncidentController {
  static async search(req: Request, res: Response): Promise<void> {
    const filters = res.locals.query;
    const data = await incidentService.search(filters, req.user!);
    res.json({ success: true, data });
  }

  static async getById(req: Request, res: Response): Promise<void> {
    const id = res.locals.id;
    const data = await incidentService.getById(id, req.user!);
    res.json({ success: true, data });
  }

  static async create(req: Request, res: Response): Promise<void> {
    const input = res.locals.body;
    const data = await incidentService.create(input, req.user!);
    res.status(201).json({ success: true, data });
  }

  static async update(_req: Request, res: Response): Promise<void> {
    const id = res.locals.id;
    const input = res.locals.body;
    const data = await incidentService.update(id, input);
    res.json({ success: true, data });
  }

  static async remove(_req: Request, res: Response): Promise<void> {
    const id = res.locals.id;
    await incidentService.remove(id);
    res.sendStatus(204);
  }
}
