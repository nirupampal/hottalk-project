import StoragePage from './StoragePage'
import { useSharedWithdrawTotal } from '../sharedWithdraw.js'
import { useSharedWalletBalance } from '../sharedWallet.js'

function StorageAdmin(props) {
  const [walletBalance] = useSharedWalletBalance(props.user)
  const [withdrawTotal] = useSharedWithdrawTotal(props.user)

  return (
    <StoragePage
      {...props}
      allowDownload
      balanceSummary={{
        withdraw: withdrawTotal,
        wallet: walletBalance,
      }}
      showWithdrawBar={false}
    />
  )
}

export default StorageAdmin
