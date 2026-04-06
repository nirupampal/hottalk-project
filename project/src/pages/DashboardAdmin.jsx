import DashboardPage from './DashboardPage'
import StorageAdmin from './StorageAdmin'

function DashboardAdmin(props) {
  return <DashboardPage {...props} StorageComponent={StorageAdmin} showAdminColumns />
}

export default DashboardAdmin
