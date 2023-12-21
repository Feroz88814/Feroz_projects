// components/Header.tsx
import React from 'react';
import Typography from "./Typography"
import styles from "./styleguide.module.scss";

const StyleguideLayout: React.FC = () => {
  return (
    <>
        <div className='container pt-md-5'>
            <div className='d-flex gap-5'>
                <div className={styles.act_grid}>
                    <h2>Large Buttons</h2>
                    <button className='act-btn act-btn-primary act-btn--lg'>button</button>
                    <button className='act-btn act-btn-blue act-btn--lg'>button</button>
                    <button className='act-btn act-btn-grey act-btn--lg'>button</button>
                </div>
                <div className={`${styles.act_grid}`}>
                    <h2>Small Buttons</h2>
                    <button className='act-btn act-btn-primary act-btn--sm'>button</button>
                    <button className='act-btn act-btn-blue act-btn--sm'>button</button>
                    <button className='act-btn act-btn-grey act-btn--sm'>button</button>
                </div>
            </div>
            <div className='d-flex gap-5'>
                <div className={`${styles.act_grid} mt-5`}>
                    <h2>Buttons Borders</h2>
                    <button className='act-btn act-border act-border-pri act-btn--lg'>button</button>
                    <button className='act-btn act-border act-border-gray act-btn--lg'>button</button>
                    <button className='act-btn act-border act-border-pri-info act-btn--lg'>button</button>
                    <button className='act-btn act-border act-btn--lg'>button</button>
                </div>
                <div className={`${styles.act_grid} mt-5`}>
                    <h2>Buttons Borders</h2>
                    <button className='act-btn act-border act-border-pri act-btn--sm'>button</button>
                    <button className='act-btn act-border act-border-gray act-btn--sm'>button</button>
                    <button className='act-btn act-border act-border-pri-info act-btn--sm'>button</button>
                    <button className='act-btn act-border act-btn--sm'>button</button>
                </div>
            </div>
            <div>
                <Typography />
            </div>
        </div>
    </>
  );
};

export default StyleguideLayout;
