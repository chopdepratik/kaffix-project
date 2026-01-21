import "./JoinOurClub.css"

function JoinOurClub() {
    return (
        <section className="join-club-section">
            <div className="join-club-container">
                <span className="club-subtitle">JOIN OUR BREW CLUB</span>
                <h2 className="club-title">Get exclusive deals & news</h2>
                <p className="club-desc">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
                    tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
                </p>

                <form className="club-form">
                    <input type="email" placeholder="Enter Your Email" />
                    <button type="submit">Subscribe</button>
                </form>
            </div>
        </section>
    )
}

export default JoinOurClub
