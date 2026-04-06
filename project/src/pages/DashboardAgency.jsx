import DashboardPage from './DashboardPage'
import StorageAgency from './StorageAgency'

function DashboardAgency(props) {
  return <DashboardPage {...props} StorageComponent={StorageAgency} />
}

export default DashboardAgency
