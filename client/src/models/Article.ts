interface Article {
  _id: string
  title: string
  content: string
  summary: string
  author: string
  likes: string[]
  commentsCount: number
  lastCommentedAt: string
  lastCommentedBy: string
  createdAt: Date
  updatedAt: Date
}

export default Article