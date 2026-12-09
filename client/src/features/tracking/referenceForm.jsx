import { useState } from "react"
/*
const repairs = {
    'REP-1042': {
        status: 'Ready for collection',
        message: 'Your laptop is ready to collect'
    },
    'REP-1043': {
        status: 'In progress',
        message: 'This might take some time'
    },
    'REP-1044': {
        status: 'Received',
        message: 'Your device will be worked on shortly '
    },
    'REP-1045': {
        status: 'Collected',
        message: 'Its as good as new'
    }
}
    */

function referenceForm({repairs}) {
    const [referenceNumber, setReferenceNumber] = useState('')
    const [repairResult, setRepairResult] = useState(null)
    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()

        const cleanedRef = referenceNumber.trim().toUpperCase()

        if(!cleanedRef){
            setRepairResult(null)
            setError('Enter a repair reference')
            return
        }

        const foundRepair = repairs.find((r) => r.reference.toUpperCase() === cleanedRef)
        
        if(foundRepair){
            setRepairResult({ id: cleanedRef, ...foundRepair })
            setError('')
        } else{
            setRepairResult(null)
            setError(`No repair found for reference "${cleanedRef}"`)
        }
    }

    const getStatusClass = (status) => {
        switch(status){
            case "Received":
                return 'received';
            case "In progress":
                return 'in-progress';
            case "Ready for collection":
                return 'ready';
            case "Collected":
                return 'collected';
            default: 
                return ''
        }
    }

    const statusClass = repairResult ? getStatusClass(repairResult.status): ''

    return(
        <div className="page-wrapper">
            
            <form onSubmit={handleSubmit} className="tracker-card">

                <h2>Track Your Repair</h2>
                <p>Enter your reference number below to check your status.</p>

                <input type="text" value={referenceNumber} onChange={(e) => setReferenceNumber(e.target.value)} placeholder="e.g. REP-1042" aria-label="Repair reference number" />

                <button type="submit">Track Repair</button>

                {repairResult && (
                    <div className={`status-box ${statusClass}`}>

                        <span className={`badge ${statusClass}`}>{repairResult.status}</span>
                        <p className="status-message">{repairResult.message}</p>

                    </div>
                )}

                {error && (
                    <div className="status-box error">

                        <p>{error}</p>

                    </div>
                )}

            </form>

        </div>
    )
}

export default referenceForm