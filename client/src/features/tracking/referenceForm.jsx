function referenceForm() {
    return(
        <div className="page-wrapper">
            
            <form action="submit" className="tracker-card">

                <h2>Track Your Repair</h2>
                <p>Enter your reference number below to check your status.</p>

                <input type="text" placeholder="e.g. REP-10492" aria-label="Repair reference number" />

                <button type="submit">Track Repair</button>

            </form>

        </div>
    )
}

export default referenceForm