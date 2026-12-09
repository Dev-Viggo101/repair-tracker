import { useState } from "react"
import { initial_repairs } from "../../../data/repairsData"

const status_options = [
    "All statuses",
    "Received",
    "In progress",
    "Ready for collection",
    "Collected"
]

function StaffRepairs({ repairs, onAddRepair }){

    const [searchQuery, setSearchQuery] = useState("")
    const [selectedStatus, setSelectedStatus] = useState("All statuses")

    const [isFormOpen, setIsFormOpen] = useState(false)
    const [customerName, setCustomerName] = useState('')
    const [device, setDevice] = useState('')
    const [problem, setProblem] = useState('')
    const [formErrors, setFormErrors] = useState({})

    const generateNextReference = () => {
        const numbers = repairs.map((r) => {
            const num = parseInt(r.reference.replace('REP-', ''), 10)
            return isNaN(num) ? 1000 : num
        })
        const highest = numbers.length > 0 ? Math.max(...numbers) : 1041
        return `REP-${highest + 1}`
    }

    const handleCreateRepair = (e) => {
        e.preventDefault()

        const errors = {}

        if(!customerName.trim()){
            errors.customerName = "Customer name is required" 
        }
        if(!device.trim()){
            errors.device = "Device is required"
        }
        if(!problem.trim()){
            errors.problem = "Reported problem is required"
        }

        if(Object.keys(errors).length > 0){
            setFormErrors(errors)
            return
        }

        const newJob = {
            reference: generateNextReference(),
            customerName: customerName.trim(),
            device: device.trim(),
            problem: problem.trim(),
            status: "Received",
            message: "We've received your device"
        }

        onAddRepair(newJob)

        setCustomerName('')
        setDevice('')
        setProblem('')
        setFormErrors({})
        setIsFormOpen(false)
    }

    const handleCancelForm = () => {
        setCustomerName('')
        setDevice('')
        setProblem('')
        setFormErrors({})
        setIsFormOpen(false)
    }

    const filteredRepairs = repairs.filter((repair) => {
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
                        <p>Search, filter, and register customer repair requests.</p>

                    </div>

                    {!isFormOpen && (
                        <button type="button" className="primary-btn" onClick={() => setIsFormOpen(true)}>
                            + New Repair
                        </button>
                    )}

                </header>

                {isFormOpen && (
                    <form onSubmit={handleCreateRepair} className="new-repair-panel">
                        
                        <h3>Register New Repair</h3>

                        <div className="form-group">

                            <label htmlFor="customerName">Customer Name *</label>
                            <input id="customerName" type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="e.g. Sipho Ndlovu"/>

                            {formErrors.customerName && (
                                <span className="field-error">{formErrors.customerName}</span>
                            )}

                        </div>

                        <div className="form-group">

                            <label htmlFor="device">Device *</label>
                            <input id="device" type="text" value={device} onChange={(e) => setDevice(e.target.value)} placeholder="e.g. Lenovo ThinkPad X1" />

                            {formErrors.device && (
                                <span className="field-error">{formErrors.device}</span>
                            )}

                        </div>

                        <div className="form-group">

                            <label htmlFor="problem">Reported Problem *</label>
                            <textarea id="problem" rows="3" value={problem} onChange={(e) => setProblem(e.target.value)} placeholder="Describe the issue reported by the customer..." />

                            {formErrors.problem && (
                                <span className="field-error">{formErrors.problem}</span>
                            )}

                        </div>

                        <div className="form-actions">

                            <button type="button" className="secondary-btn" onClick={handleCancelForm}>Cancel</button>
                            <button type="submit" className="primary-btn">Save Repair</button>

                        </div>

                    </form>
                )}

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