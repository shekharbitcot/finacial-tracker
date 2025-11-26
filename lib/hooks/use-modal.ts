import { useAppDispatch, useAppSelector } from "../redux/hooks"
import { openModal, closeModal } from "../redux/slices/ui-slice"

export function useModal() {
  const dispatch = useAppDispatch()
  const { modal } = useAppSelector((state) => state.ui)

  const open = (type: string, data?: any) => {
    dispatch(openModal({ type, data }))
  }

  const close = () => {
    dispatch(closeModal())
  }

  return {
    isOpen: modal.isOpen,
    type: modal.type,
    data: modal.data,
    open,
    close,
  }
}
