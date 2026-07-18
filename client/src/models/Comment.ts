interface Comment {
  _id: string
  content: string
  author: string
  article: string
  likes: string[]
  createdAt: Date
  updatedAt: Date
}

export default Comment