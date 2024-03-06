import React from 'react'
import styles from '../news.module.scss'
import RecentCheck from '../../../../public/images/News/recentCheck.svg'
import RecentCancel from '../../../../public/images/News/recentCancel.svg'
import Image from 'next/image'

function index() {
    const recentCard = [
        {
            id: 1,
            imgType: 'accepted',
            requestType: 'Request Accepted',
            description: 'Bradley Cooper has accepted your request to connect. You can now view his portfolio.',
            action: 'View Portfolio',
            link: ''
        },
        {
            id: 2,
            imgType: 'declined',
            requestType: 'Request Declined',
            description: 'Doug Judy has declined your offer',
            action: 'Open Offers Declined',
            link: ''
        },
        {
            id: 3,
            imgType: 'accepted',
            requestType: 'Request Accepted',
            description: 'Bruno Mars has accepted your request to connect. You can now view his portfolio.',
            action: 'View Portfolio',
            link: ''
        }
    ]
    return (
        <div className={styles.recent_card}>
            <h6>Recent News</h6>
            <ul className={styles.recentNewslist}>
                {recentCard.map((item) => (
                    <li key={item.id}>
                        <div className={styles.recentNewsCard}>
                            <div className='d-flex'>
                                {item.imgType === 'accepted' && (
                                    <Image className='me-3' src={RecentCheck} alt="recentcheck" />
                                )}
                                {item.imgType === 'declined' && (
                                    <Image className='me-3' src={RecentCancel} alt="recentnews" />
                                )}
                                <div className='align-self-center'>
                                    <h6>{item.requestType}</h6>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                            <a href={item.link}>{item.action}</a>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default index