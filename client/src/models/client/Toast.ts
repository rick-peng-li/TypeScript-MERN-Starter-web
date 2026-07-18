import type { ToastPosition } from 'react-toastify'

interface Toast {
  position?: ToastPosition
  autoClose?: number
  hideProgressBar?: boolean
  closeOnClick?: boolean
  pauseOnHover?: boolean
  draggable?: boolean
}

export default Toast