interface Reply {
  _id: string
  content: string
  author: string
  createdAt: Date
}

interface Thread {
  _id: string
  title: string
  content: string
  author: string
  likes: string[]
  replies: Reply[]
  createdAt: Date
  updatedAt: Date
}

export default Thread