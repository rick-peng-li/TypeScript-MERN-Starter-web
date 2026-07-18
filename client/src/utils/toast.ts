import { toast } from 'react-toastify'
import Toast from '../models/client/Toast'

export function initToast() {
}

export function setToast(message: string, options: Toast = {}) {
  toast(message, {
    position: options.position || 'bottom-right' as const,
    autoClose: options.autoClose || 5000,
    hideProgressBar: options.hideProgressBar || false,
    closeOnClick: options.closeOnClick || true,
    pauseOnHover: options.pauseOnHover || true,
    draggable: options.draggable || true,
    ...options,
  })
}

export { ToastContainer } from 'react-toastify'