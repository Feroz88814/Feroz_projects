import React, { useState, useEffect } from 'react';
import styles from './feedback.module.scss';
import colorWraper from '../../../../../public/images/jobs/colorWrapper.png';
import Image from 'next/image';
import yesIcon from '../../../../../public/images/jobs/yes.png';
import no from '../../../../../public/images/jobs/no.png';
import okay from '../../../../../public/images/jobs/ok.png';
import { useRouter } from 'next/router';
import { offerFeedback } from '../../../../pages/api/dashboard';
import { showToast } from '../../../Common/Methods';

const AcceptFeedback = () => {
  const router = useRouter();
  const [data, setData] = useState<any>(null); // Define data state
  const checkKey = router.query?.key;
  const [isSubmitEnabled, setIsSubmitEnabled] = useState(false); // State to track submit button

  useEffect(() => {
    // Access location state
    let parsedData = null;
    if (router.query.data) {
      if (Array.isArray(router.query.data)) {
        parsedData = JSON.parse(router.query.data[0]);
      } else {
        parsedData = JSON.parse(router.query.data);
      }
    }
    setData(parsedData); // Set data state
  }, [router]);

  const [selectedAcceptance, setSelectedAcceptance] = useState<string[]>([]);
  const [selectedHelping, setSelectedHelping] = useState<{ [key: number]: string }>({});
  const [actualizedComment, setActualizedComment] = useState<string>('');
  const [companyComment, setCompanyComment] = useState<string>('');

  const acceptance = [
    { id: 1, item: 'Salary' },
    { id: 2, item: 'Job Content' },
    { id: 3, item: 'Industry' },
    { id: 4, item: 'Company' },
    { id: 5, item: 'Potential team & leader' },
  ];

  const helping = [
    {
      id: 1,
      title: 'Clarity of Information',
      comment: [
        { cid: 1, icon: yesIcon, answer: 'Yes' },
        { cid: 2, icon: okay, answer: 'Okay' },
        { cid: 3, icon: no, answer: 'No' },
      ],
    },
    {
      id: 2,
      title: 'Efficiency in matching',
      comment: [
        { cid: 4, icon: yesIcon, answer: 'Yes' },
        { cid: 5, icon: okay, answer: 'Okay' },
        { cid: 6, icon: no, answer: 'No' },
      ],
    },
    {
      id: 3,
      title: 'Responsiveness',
      comment: [
        { cid: 7, icon: yesIcon, answer: 'Yes' },
        { cid: 8, icon: okay, answer: 'Okay' },
        { cid: 9, icon: no, answer: 'No' },
      ],
    },
  ];

  useEffect(() => {
    // Enable the submit button if any field has been interacted with
    const isAcceptanceSelected = selectedAcceptance.length > 0;
    const isHelpingSelected = Object.keys(selectedHelping).length > 0;
    const isCommentFilled = actualizedComment.trim() !== '' || companyComment.trim() !== '';
    setIsSubmitEnabled(isAcceptanceSelected || isHelpingSelected || isCommentFilled);
  }, [selectedAcceptance, selectedHelping, actualizedComment, companyComment]);

  const selectAcceptanceReason = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedValue = event.target.value;
    setSelectedAcceptance((prevSelected) => [...prevSelected, selectedValue]);
  };

  const selectHelpingReason = (titleId: number, answer: string) => {
    setSelectedHelping((prevSelected) => ({ ...prevSelected, [titleId]: answer }));
  };

  const handleActualizedCommentChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setActualizedComment(event.target.value);
  };

  const handleCompanyCommentChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCompanyComment(event.target.value);
  };

  const handleSubmit = async () => {
    try {
      const clarity = Object.keys(selectedHelping).some((titleId) => selectedHelping[parseInt(titleId)] === 'Yes')
        ? 'Yes'
        : 'No';

      const matchingEfficiency = Object.keys(selectedHelping).some((titleId) => selectedHelping[parseInt(titleId)] === 'Okay')
        ? 'Okay'
        : 'No';

      const responsiveness = Object.keys(selectedHelping).some((titleId) => selectedHelping[parseInt(titleId)] === 'No')
        ? 'No'
        : 'Yes';

      const response = await offerFeedback({
        shortlisted_id: data[0]?.shortlisted_id,
        acceptance_reason: selectedAcceptance,
        information_clarity: clarity,
        matching_efficiency: matchingEfficiency,
        responsiveness: responsiveness,
        additional_comments: actualizedComment,
        engaged_company_feedback: companyComment,
      });

      if (response?.data?.success) {
        showToast('Thanks for the feedback', 'success');
        router.push('/executive-dashboard/jobs');
      } else {
        showToast('Error while sending feedback', 'error');
      }
    } catch (error) {
      showToast('Error while sending feedback', 'error');
    }
  };

const handleSkip =()=>{
  router.push('/executive-dashboard/jobs')
}
  return (
    <div className={`${styles['act-feedback-wraper']} act-bgradial`}>
      <div>
        {checkKey === 'Accept' ? (
          <div className={styles.textContent}>
            <h2 className="fs-40">Congratulations on your new job!</h2>
            <p className="fs-16">Help us get better by giving us 2 mins of your time!</p>
          </div>
        ) : (
          <div className={styles.textContent}>
            <h3 className="fs-40">
              You did not proceed with a job proposal from {data?.[0]?.company_name}!
            </h3>
            <p className="fs-16 pt-3 pt-md-0">Help us get better by giving us 2 mins of your time!</p>
          </div>
        )}
        <div className={styles.wrapperColor}>
          <Image src={colorWraper} alt="" />
        </div>
      </div>
      <div className={`act-border-rec ${styles.rightForm}`}>
        <div>
          <h5 className="fs-20">
            To help Actualized become better, please let us know why you accepted this job -
          </h5>
          <div className={styles.multiselect}>
            {acceptance.map((ele) => (
              <div className={styles.acceptance} key={ele.id}>
                <input
                  type="checkbox"
                  id={ele.id.toString()}
                  name={ele.item}
                  value={ele.item}
                  onChange={selectAcceptanceReason}
                  style={{ cursor: 'pointer' }}
                />
                <label
                  htmlFor={ele.id.toString()}
                  className="fs-18"
                  style={{ cursor: 'pointer' }}
                >
                  {ele.item}
                </label>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.comments}>
          <h5 className="fs-20">
            Was Actualized efficient in helping you with your search process?
          </h5>
          <div>
            {helping.map((item) => (
              <div className={`${styles.points} ${styles.padding_points}`} key={item.id}>
                <h6>{item.title}</h6>
                <div className={`d-flex ${styles.feedback_mb_issues}`}>
                  {item.comment.map((ele) => (
                    <div
                      key={ele.cid}
                      className={styles.reaction}
                      onClick={() => selectHelpingReason(item.id, ele.answer)} // Use an anonymous function
                      data-value={ele.answer || ''}
                      style={{ cursor: 'pointer' }}
                    >
                      <Image
                        src={ele.icon}
                        alt=""
                        // style={{
                        //   filter:
                        //     selectedHelping[item.id] === ele.answer
                        //       ? 'invert(1)'
                        //       : 'none',
                        // }}
                      />
                      <p
                        style={{
                          color:
                            selectedHelping[item.id] === ele.answer
                              ? 'blue'
                              : 'black',
                              fontWeight:600
                        }}
                      >
                        {ele.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.comments}>
          <h5 className={`fs-20 ${styles.font_size_css}`}>Any other comment on Actualized?</h5>
          <textarea
            value={actualizedComment}
            onChange={handleActualizedCommentChange}
            placeholder="I am very happy to connect with Actualized"
          />
        </div>
        <div className={`${styles.comments}`}>
          <h5 className={`fs-20 ${styles.font_size_css}`}>Any comment on the company you engaged with?</h5>
          <textarea
            value={companyComment}
            onChange={handleCompanyCommentChange}
            placeholder="I am very happy to connect with Actualized"
          />
        </div>
        <div className={styles.comments}>
          <button
            className="act-btn act-btn-primary"
            onClick={handleSubmit}
            disabled={!isSubmitEnabled} // Disable button if not enabled
          >
            Submit
          </button>
          <button
            className={`act-btn ${styles.skip_btn_hide}`}
            onClick={handleSkip}
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
};

export default AcceptFeedback;
