interface Article {
  _id: string
  title: string
  content: string
  summary: string
  author: string
  likes: string[]
  comments: string[]
  createdAt: Date
  updatedAt: Date
}

export default Article