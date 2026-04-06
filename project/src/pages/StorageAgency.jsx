import StoragePage from './StoragePage'
import { useSharedWalletBalance } from '../sharedWallet.js'
import {
  useSharedPendingWithdrawRequest,
  useSharedWithdrawTotal,
} from '../sharedWithdraw.js'

function StorageAgency(props) {
  const [walletBalance, setWalletBalance] = useSharedWalletBalance(props.user)
  const [withdrawTotal, setWithdrawTotal] = useSharedWithdrawTotal(props.user)
  const [pendingWithdrawRequest, setPendingWithdrawRequest] = useSharedPendingWithdrawRequest(props.user)

  const handleAcceptPendingWithdraw = () => {
    if (!pendingWithdrawRequest) {
      return
    }

    setWithdrawTotal((current) => current + pendingWithdrawRequest.amount)
    setWalletBalance((current) => Math.max(0, current - pendingWithdrawRequest.amount))
    setPendingWithdrawRequest(null)
  }

  const handleDeclinePendingWithdraw = () => {
    setPendingWithdrawRequest(null)
  }

  return (
    <StoragePage
      {...props}
      balanceSummary={{
        withdraw: withdrawTotal,
        wallet: walletBalance,
      }}
      pendingWithdrawAmount={pendingWithdrawRequest?.amount ?? null}
      pendingWithdrawUpi={pendingWithdrawRequest?.upiId || ''}
      onAcceptPendingWithdraw={handleAcceptPendingWithdraw}
      onDeclinePendingWithdraw={handleDeclinePendingWithdraw}
      showWithdrawBar={false}
    />
  )
}

export default StorageAgency
