import { useState } from "react"
import { initial_repairs } from "../../../data/repairsData"

const status_options = [
    "All statuses",
    "Received",
    "In progress",
    "Ready for collection",
    "Collected"
]

function StaffRepairs(){

    const [searchQuery, setSearchQuery] = useState("")
    const [selectedStatus, setSelectedStatus] = useState("All statuses")

    const filteredRepairs = initial_repairs.filter((repair) => {
        const query = searchQuery.trim().toLowerCase()
        const matchesSearch = repair.reference.toLowerCase().includes(query) || repair.customerName.toLowerCase().includes(query)

        const matchesStatus = selectedStatus === "All statuses" || repair.status === selectedStatus

        return matchesSearch && matchesStatus
    })

    const getBadgeClass = (status) => {
        switch(status){
            case "Received":
                return "badge received";
            case "In progress":
                return "badge in-progress";
            case "Ready for collection":
                return "badge ready";
            case "Collected":
                return "badge collected";
            default:
                return "badge";
        }
    }

    return(
        <div className="dashboard-wrapper">

            <div className="dashboard-card">

                <header className="dashboard-header">

                    <div>

                        <h1>Repair Jobs</h1>
                        <p>Search and filter all active and completed customer repairs.</p>

                    </div>

                </header>

                <div className="filter-bar">

                    <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search by reference or customer name..." aria-label="Search repairs" className="search-input" />

                    <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} aria-label="Filter by status" className="status-select">
                        {status_options.map((status) => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>

                </div>

                {filteredRepairs.length > 0 ? (
                    <div className="table-container">

                        <table className="repairs-table">

                            <thead>

                                <tr>
                                    <th>Reference</th>
                                    <th>Customer Name</th>
                                    <th>Device</th>
                                    <th>Status</th>
                                </tr>

                            </thead>
                            <tbody>

                                {filteredRepairs.map((repair) => (
                                    <tr key={repair.reference}>
                                        <td className="ref-cell">{repair.reference}</td>
                                        <td>{repair.customerName}</td>
                                        <td>{repair.device}</td>
                                        <td>
                                            <span className={getBadgeClass(repair.status)}>
                                                {repair.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}

                            </tbody>

                        </table>

                    </div>
                ) : (
                    <div className="empty-state">
                        <p>No repairs match your filters.</p>
                    </div>
                )}

            </div>

        </div>
    )
}

export default StaffRepairs