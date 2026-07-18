interface Notification {
  _id: string
  content: string
  user: string
  createdAt: Date
  acknowledged: boolean
}

export default Notification