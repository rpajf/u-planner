import { Router } from 'express'
import type { TaskService } from '@core/services/task.service'
export function taskRouter(service: TaskService) {
  const router = Router()

  router.get('/', async (_req, res) => {
    const tasks = await service.getAll()
    res.json(tasks)
  })

  router.get('/:id', async (req, res) => {
    const task = await service.getById(req.params.id)
    if (!task) return res.status(404).json({ error: 'Not found' })
    res.json(task)
  })

  router.post('/', async (req, res) => {
    const task = await service.create(req.body)
    res.status(201).json(task)
  })

  router.put('/:id', async (req, res) => {
    const task = await service.update(req.params.id, req.body)
    if (!task) return res.status(404).json({ error: 'Not found' })
    res.json(task)
  })

  router.patch('/:id/done', async (req, res) => {
    const task = await service.complete(req.params.id)
    if (!task) return res.status(404).json({ error: 'Not found' })
    res.json(task)
  })

  router.delete('/:id', async (req, res) => {
    await service.delete(req.params.id)
    res.status(204).send()
  })

  return router
}
