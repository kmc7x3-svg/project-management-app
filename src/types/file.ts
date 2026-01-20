export type FileKind = 'text' | 'binary'

export interface ProjectFile {
  id: string
  name: string
  kind: FileKind
  content: string
  updatedAt: string
}

