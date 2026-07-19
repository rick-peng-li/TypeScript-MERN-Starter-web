interface Thread {
  _id: string
  title: string
  content: string
  author: string
  likes: string[]
  commentsCount: number
  lastCommentedAt: string
  lastCommentedBy: string
  removedEternally: boolean
  createdAt: Date
  updatedAt: Date
}

export default Thread