import React from 'react'

const Typography: React.FC = () => {
    return (
        <div className='mt-5'>
            <h2 className='mb-4'>Typography</h2>
            <div>
                <h1 className='h1'>H1 Headline</h1>
                <h2 className='h2'>H2 Headline</h2>
                <h3 className='h3'>H3 Headline</h3>
                <h5 className='fs-26'>h4 Subtitle Large</h5>
                <h6 className='fs-24'>h5 Subtitle Medium</h6>
                <h6 className='fs-20'>h6 Body  Medium</h6>
            </div>
            <h2 className='mt-5 mb-3'>Text gradients</h2>
            <div className='col-4'>
                <h3 className='h2 act-textgradient--pri'>is backed by </h3>
                <h3 className='fs-40 fw-semibold act-textgradient--sec'>For Executives </h3>
                <h3 className='fs-40 fw-semibold act-textgradient--slide'>For Executives </h3>
            </div>
        </div>
    );
};

export default Typography;

