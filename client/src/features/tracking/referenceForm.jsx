import { useState } from "react"

const repairs = {
    'REP-1042': {
        status: 'Ready for collection',
        message: 'Your laptop is ready to collect'
    }
}

function referenceForm() {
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

        const foundRepair = repairs[cleanedRef]
        
        if(foundRepair){
            setRepairResult({ id: cleanedRef, ...foundRepair })
            setError('')
        } else{
            setRepairResult(null)
            setError(`No repair found for reference "${cleanedRef}"`)
        }
    }
    return(
        <div className="page-wrapper">
            
            <form onSubmit={handleSubmit} className="tracker-card">

                <h2>Track Your Repair</h2>
                <p>Enter your reference number below to check your status.</p>

                <input type="text" value={referenceNumber} onChange={(e) => setReferenceNumber(e.target.value)} placeholder="e.g. REP-1042" aria-label="Repair reference number" />

                <button type="submit">Track Repair</button>

                {repairResult && (
                    <div className="status-box success">

                        <span className="status-badge">{repairResult.status}</span>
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