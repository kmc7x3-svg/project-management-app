export type ProjectStatus = 'in-progress' | 'completed' | 'planned'

export interface Project {
  id: string
  name: string
  description: string
  status: ProjectStatus
  updatedAt: string
}

