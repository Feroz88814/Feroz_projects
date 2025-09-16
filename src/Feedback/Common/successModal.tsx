import React from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import successImg from "../../../public/images/feedback/success.png";

const SuccessModal: React.FC = () => {
  const router = useRouter();
  const checkType = router?.query?.user;

  const handleExisting = () => {
    router.push("/executive-dashboard/portfolio");
  };

  const handleGuest = () => {
    router.push(window.location.origin);
  };

  return (
    <div className="p-4 text-center">
      <h4 className="font-semibold text-lg">Feedback Submitted Successfully</h4>
      <p className="mt-2 text-gray-600">Thank you for your feedback!</p>
      <p className="text-gray-600">Your input has been shared with Alex.</p>

      <div className="pt-5">
        <Image src={successImg} alt="Success Icon" width={140} height={140} />
      </div>

      <div className="d-flex justify-content-center gap-4 pt-5">
        {checkType === "Existing" && (
          <button
            onClick={handleExisting}
            className="act-btn act-border-pri-info px-5 fs-14 fw-medium"
          >
            Close
          </button>
        )}
        {checkType === "Guest" && (
          <button
            onClick={handleGuest}
            className="act-btn act-btn-primary px-5 fs-14 fw-medium"
          >
            Try Actualized
          </button>
        )}
      </div>
    </div>
  );
};

export default SuccessModal;
