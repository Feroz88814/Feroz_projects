import React from 'react'
import styles from '../news.module.scss'

interface IndexProps {
    date: string;
    greeting: string;
}

function index({ date, greeting }: IndexProps) {
    return (
        <div className={styles.greet_card}>
            <label>{date}</label>
            <h4>{greeting}</h4>
        </div>
    )
}

export default index