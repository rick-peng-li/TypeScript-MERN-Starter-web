import { Store } from 'redux'

export default class ToastWrapper {
  private store: Store

  constructor(store: Store) {
    this.store = store
  }

  getStore(): Store {
    return this.store
  }
}