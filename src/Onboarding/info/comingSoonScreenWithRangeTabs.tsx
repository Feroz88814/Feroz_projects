import React, { useState, useEffect } from 'react';
import styles from '../../Onboarding/Common/Onboarding.module.scss';
import StepComponent from '../Common/StepComponent';
import ComingSoon from '../../../public/images/coming-soon.png';
import Image from 'next/image';
import RangeSlider from '../../Components/Common/rangeInput';

const ComingSoonScreenSliderTabs = ({
    data,
    handleChangeQut,
    answerType,
    alldata,
}: any) => {
    const convertToNumber = (str: string) => {
        const suffixes: { [key: string]: number } = {
            K: 1000,
            M: 1000000,
            B: 1000000000,
        }

        const regex: RegExp = /^(\d*\.?\d+)([KMB])$/
        const match: RegExpMatchArray | null = str.match(regex)

        if (!match) {
            return parseFloat(str)
        }

        const [, number, suffix] = match
        const multiplier: number = suffixes[suffix]

        return parseFloat(number) * multiplier
    }
    const findRange = (number: any, options: any) => {
        for (let i = 0; i < options?.length; i++) {
            const range = options[i]
            const minValue = range.min
            const maxValue = range.max || Infinity // If max is not specified, set it to Infinity
            if (number >= minValue && number < maxValue) {
                return range
            }
        }
    }
    const convertDollars = (dollars: any, unit: any) => {
        if (unit === 'K') {
            return dollars * 1000
        } else if (unit === 'M') {
            return dollars * 1000000
        } else if (unit === 'B') {
            return dollars * 1000000000
        } else if (unit === '') {
            return dollars
        }
    }
    const numberTodollars = (number: any) => {
        if (number >= 1000000000) {
            return number / 1000000000 + ' B'
        } else if (number >= 1000000) {
            return number / 1000000 + ' M'
        } else if (number >= 1000) {
            return number / 1000 + ' k'
        } else {
            return number?.toString()
        }
    }

    const rcsliderOptions1 = data?.onboardingOption
    const rcsliderOptionsTab = rcsliderOptions1?.map((va: any, index: any) => {
        return {
            ...va,
            min: convertDollars(va?.min, va?.unit_for_min),
            max: convertDollars(va?.max, va?.unit_for_max),
            steps: index === 0 || index === 1 ? 5 : index === 2 ? 50 : 500,
        }
    })
    const defaultValue = alldata[data.postID]?.answer as number
    const defaultOptions = findRange(defaultValue, rcsliderOptionsTab)


    const [rcsliderOptions, setRcsliderOptions] = useState({
        min: defaultOptions?.min || convertToNumber(data?.onboardingOption[0].min + data?.onboardingOption[0].unit_for_min),
        max: defaultOptions?.max || convertToNumber(data?.onboardingOption[0].max + data?.onboardingOption[0].unit_for_max),
        unit_for_min: data?.onboardingOption[0].unit_for_min,
        unit_for_max: data?.onboardingOption[0].unit_for_max,
    });

    const [sliderValue, setSliderValue] = useState<any>(
        defaultValue || rcsliderOptionsTab[0].min,
    );

    const [selectedOption, setSelectedOption] = useState(
        defaultOptions?.label || rcsliderOptionsTab[0].label,
    );

    const handleSliderChange = (value: number | number[]) => {
        setSliderValue(value as number);
    };

    useEffect(() => {
        const qutParam = {
            question_id: data?.postID,
            answer_type: answerType,
            answer: sliderValue,
            key_attribute: data?.keyAttr,
            sec_data: sliderValue,
        };
        handleChangeQut(qutParam);
    }, [sliderValue, data]);


    const handleOptionClick = (option: any) => {
        setSelectedOption(option.label);
        // Update range slider options dynamically
        setRcsliderOptions({
            min: convertToNumber(String(option.min) + option.unit_for_min),
            max: convertToNumber(String(option.max) + option.unit_for_max),
            unit_for_min: option.unit_for_min,
            unit_for_max: option.unit_for_max,
        });

        // Reset slider value to new range's min
        setSliderValue(convertToNumber(String(option.min) + option.unit_for_min),);
    };

    console.log('selectedOption', defaultValue, defaultOptions?.min)
    console.log('dataaa', JSON.stringify(data.onboardingOption, null, 2))

    return (
        <div className={`${styles.act_stepsgrid} `}>
            <div>
                <StepComponent heading={data?.title} description={data?.subContent} />
                <div className={`${styles.act_radiogroup} align-items-md-start`}>
                    <p className={`${styles.act_pick_a_band}`}>
                        <span>*</span> Pick a band, then move the slider
                    </p>
                    {data?.onboardingOption.map((option: any) => (
                        <label
                            className={`${styles.act_selectionlabel} act-radiolabel 
                                ${selectedOption === option.label ? 'act-selectionlabel-checked' : ''}`}
                            key={option.label}
                        >
                            <input
                                type="radio"
                                name="onboardingOption"
                                value={option.label}
                                checked={selectedOption === option.label}
                                onChange={() => handleOptionClick(option)}
                            />
                            {option.label}
                        </label>
                    ))}
                </div>

                <div className="mt-5 pt-4 pt-md-2">
                    <RangeSlider
                        min={rcsliderOptions.min}
                        max={rcsliderOptions.max}
                        value={sliderValue}
                        onChange={handleSliderChange}
                        unit=""
                        format={answerType === 'totalvalueofm&adeals' ? 'dollars' : ''}
                    />

                    <div className="d-flex justify-content-between mt-1">
                        <span>
                            {parseInt(numberTodollars(rcsliderOptions.min))}{' '}
                            {rcsliderOptions.unit_for_min}{' '}
                        </span>
                        <span>
                            {parseInt(numberTodollars(rcsliderOptions.max))}{' '}
                            {rcsliderOptions.unit_for_max}
                        </span>
                    </div>
                    <p
                        className="fs-14 mt-3"
                        style={{ fontStyle: 'italic', color: 'rgba(50, 50, 50, 0.75)' }}
                    >
                        Slide to change numbers
                    </p>
                </div>
            </div>
            <div className={'act-panelcard-highlight'}>
                <Image src={ComingSoon} alt="chart" className={styles.act_chartBox} />
            </div>
        </div>
    );
};

export default ComingSoonScreenSliderTabs;
