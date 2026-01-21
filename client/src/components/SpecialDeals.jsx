import React from 'react'
import './SpecialDeals.css'

function SpecialDeals() {
    return (
        <section className='special-deals-container'>
            <div className='deals-header'>
                <span className='subtitle'>SPECIAL DEALS</span>
                <h2 className='main-title'>Limited offers just for you</h2>
            </div>
            <div className='deals-grid'>
                <div className="deals-grid-left">
                    <img src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-TUQC7J8.jpg" alt="" />
                    <div className="content absolute-content">
                        <span className='tag'>B1G1</span>
                        <h3 className='title'>Buy 1 Get 1 Free – Weekdays, 3 PM to 6 PM.</h3>
                        <button className='grab-btn'>Grab The Deal</button>
                    </div>
                </div>
                <div className="deals-grid-right">
                    <div className="deals-grid-right-top">
                        <div className="deals-grid-right-top-left">
                            <img src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-BTKMEJN.jpg" alt="" />
                            <div className="content absolute-content">
                                <span className='tag'>B1G1</span>
                                <h3 className='title'>Buy 1 Get 1 Free – Weekdays, 3 PM to 6 PM.</h3>
                                <button className='grab-btn'>Grab The Deal</button>
                            </div>

                        </div>
                        <div className="deals-grid-right-top-right">
                            <img src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-BTKMEJN.jpg" alt="" />

                        </div>

                    </div>

                    <div className="deals-grid-right-bottom">
                        <div className="deals-grid-right-bottom-left">
                            <img src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-5DHN5KB.jpg" alt="" />

                        </div>
                        <div className="deals-grid-right-bottom-right">
                            <img src="https://templates.sparklethings.com/kaffix/wp-content/uploads/sites/89/2025/08/image-ZA4L2B7.jpg" alt="" />
                            <div className="content absolute-content">
                                <span className='tag'>B1G1</span>
                                <h3 className='title'>Buy 1 Get 1 Free – Weekdays, 3 PM to 6 PM.</h3>
                                <button className='grab-btn'>Grab The Deal</button>
                            </div>

                        </div>


                    </div>


                </div>
            </div>
        </section>
    )
}

export default SpecialDeals