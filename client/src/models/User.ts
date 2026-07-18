interface User {
  _id: string
  email: string
  password?: string
  name: string
  gender?: string
  address?: string
  website?: string
  avatarUrl?: string
  preferences?: Map<string, string>
  createdAt?: Date
  updatedAt?: Date
}

export default User