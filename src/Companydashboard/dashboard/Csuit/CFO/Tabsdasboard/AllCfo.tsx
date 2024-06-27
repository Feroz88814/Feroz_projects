import React, { useState, useEffect } from 'react';
import CardTabs from '../../../../Common/cardTabs';
import { useWindowSize } from '../../../../../Components/Common/Methods';
import ContentModal from '../Preferences/ModalContent/ContentModal';
import styles from './tabsdashboard.module.scss';
import ProfileContent from '../Tabscontent/Profile/Profile1';
const AllCfo = (props: any) => {
  const [activeTab, setActiveTab] = useState<string>('');
  const [showModal, setShowModal] = useState<boolean>(false);

  const { setLoading, searchParams, userData, onTabChange } = props;

  useEffect(() => {
    if (userData?.length > 0) {
      setActiveTab(userData[0].shortlisted_id);
    }
  }, [userData]);

  const handleTabSelect = (shortlistedId: string) => {
    setActiveTab(shortlistedId);
    setShowModal(true);
  };

  const handleClose = () => setShowModal(false);

  const { width } = useWindowSize();
  const filteredUserData = userData?.filter(
    (user: any) => user.shortlisted_id === activeTab,
  );

  return (
    <>
      {userData?.length > 0 ? (
        <div className="row d-flex px-0">
          <CardTabs
            tabsData={userData}
            onTabSelect={handleTabSelect}
            layout={width < 768 ? 'buttonTabs' : undefined}
          />
          <div className={`${styles['act-cardtab-content']} col-lg-8 mt-3 mt-md-0 px-0`}>
            {width < 768 ? <ContentModal
              show={showModal}
              handleClose={handleClose}
              filteredUserData={filteredUserData}
              setLoading={setLoading}
              searchParams={searchParams}
              onTabChange={onTabChange}
              title="Accepted"

            /> :
              <ProfileContent
                filteredUserData={filteredUserData}
                setLoading={setLoading}
                searchParams={searchParams}
                onTabChange={onTabChange}
                
              />}
          </div>
        </div>
      ) : (
        <p className="d-flex justify-content-center align-items-center fw-semibold fs-32 mt-4">
          NO DATA FOUND
        </p>
      )}
    </>
  );
};

export default AllCfo;
