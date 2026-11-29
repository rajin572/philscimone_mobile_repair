/* eslint-disable @typescript-eslint/no-explicit-any */
import { Modal } from "antd";
import { AllImages } from "../../../../public/images/AllImages";
import ReuseButton from "../../Button/ReuseButton";
import { getImageUrl } from "../../../helpers/config/envConfig";

interface UserModalProps {
  isViewModalVisible: boolean;
  handleCancel: () => void;
  handleApprove?: (data: any) => void
  currentRecord: any;
  isReq?: any;
}

const UserModal: React.FC<UserModalProps> = ({
  isViewModalVisible,
  handleCancel,
  handleApprove = () => { },
  currentRecord,
  isReq = false,
}) => {
  const imageUrl = getImageUrl();
  return (
    <Modal
      open={isViewModalVisible}
      onCancel={handleCancel}
      footer={null}
      centered
      className="lg:!w-[500px]"
    >
      <div className="p-2">
        <div className="text-base-color">
          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-base-color">
            Tecnician Details
          </h3>
          <div className="flex flex-col justify-center items-center gap-2 mt-5">
            {/* Avatar */}
            <img
              src={
                currentRecord?.profileImage
                  ? imageUrl + currentRecord?.profileImage
                  : AllImages.profile
              }
              alt={currentRecord?.name || "John Doe"}
              className="w-24 h-24 object-cover rounded-full"
            />
            <h2 className="text-base sm:text-lg lg:text-xl font-bold text-base-color">
              {currentRecord?.name || "John Doe"}
            </h2>
          </div>

          <div className="my-5">
            <div className="text-xs sm:text-sm lg:text-base  mt-3">
              <div className="flex items-center justify-between border-b border-input-color/20 py-1  gap-2 mb-2">
                <span className="font-semibold">Email: </span>
                <span>{currentRecord?.email || ""}</span>
              </div>

              <div className="flex items-center justify-between border-b border-input-color/20 py-1  gap-2 mb-2">
                <span className="font-semibold">Phone Number: </span>
                <span>{currentRecord?.phone || ""}</span>
              </div>
              <div className="flex items-center justify-between border-b border-input-color/20 py-1  gap-2 mb-2">
                <span className="font-semibold">Years of Experience: </span>
                <span>{currentRecord?.yearOfExperience || ""}</span>
              </div>
              {/* <div className="flex items-center justify-between border-b border-input-color/20 py-1  gap-2 mb-2">
                <span className="font-semibold">Total Service: </span>
                <span>{currentRecord?.totalService || ""}</span>
              </div> */}
              <div className="flex items-start justify-between border-b border-input-color/20 py-1  gap-2 mb-2">
                <span className="font-semibold">Specialties: </span>
                <span>{currentRecord?.specialties || ""}</span>
              </div>
            </div>
          </div>

          {isReq && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                paddingBottom: "40px",
                marginTop: "30px",
              }}
            >
              <ReuseButton
                variant="outline"
                className="!px-6 !py-5 mr-4 w-fit flex items-center justify-center gap-2"
                onClick={handleCancel}
              >
                Cancel
              </ReuseButton>
              <ReuseButton
                variant="secondary"
                className="!px-6 !py-5 w-fit flex items-center justify-center gap-2 "
                onClick={() => handleApprove(currentRecord)}
              >
                Approve
              </ReuseButton>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default UserModal;
