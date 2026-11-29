import { useState } from "react";
import UserModal from "../../../ui/Modal/User/UserModal";
import ReuseSearchInput from "../../../ui/Form/ReuseSearchInput";
import AllTechniciansTable from "../../../ui/Tables/AllTechniciansTable";
import {
  useApproveTechnicianMutation,
  useGetAllPendingTechniciansQuery,
  useRejectTechnicianMutation,
} from "../../../redux/features/technicians/techniciansApi";
import { ITechnician } from "../../../types";
import ApproveModal from "../../../ui/Modal/ApproveModal";
import tryCatchWrapper from "../../../utils/tryCatchWrapper";
import DeclineModal from "../../../ui/Modal/DeclineModal";

const AdminAllTechniciansRequest = () => {
  const [approveTechnician] = useApproveTechnicianMutation();
  const [rejectTechnician] = useRejectTechnicianMutation();
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");

  const limit = 12;

  const { data, isFetching } = useGetAllPendingTechniciansQuery({
    page,
    limit,
    searchTerm: searchText,
  });

  const allTechnicians: ITechnician[] = data?.data?.result || [];
  const total = data?.data?.meta?.total || 0;

  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [isBlockModalVisible, setIsBlockModalVisible] = useState(false);
  const [isUnblockModalVisible, setIsUnblockModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<ITechnician | null>(null);

  const showViewUserModal = (record: ITechnician) => {
    setCurrentRecord(record);
    setIsViewModalVisible(true);
  };

  const showBlockModal = (record: ITechnician) => {
    setCurrentRecord(record);
    setIsBlockModalVisible(true);
  };
  const showUnblockModal = (record: ITechnician) => {
    setCurrentRecord(record);
    setIsUnblockModalVisible(true);
  };

  const handleCancel = () => {
    setIsViewModalVisible(false);
    setIsBlockModalVisible(false);
    setIsUnblockModalVisible(false);
    setCurrentRecord(null);
  };

  const handleDecline = async (
    value: { reason: string },
    record: ITechnician
  ) => {
    const res = await tryCatchWrapper(
      rejectTechnician,
      { body: value, params: record._id },
      "Declining..."
    );

    if (res) {
      handleCancel();
    }
  };
  const handleApprove = async (record: ITechnician) => {
    const res = await tryCatchWrapper(
      approveTechnician,
      { params: record._id },
      "Approving..."
    );

    if (res) {
      handleCancel();
    }
  };
  return (
    <div className=" min-h-[90vh]">
      <div className="flex justify-between items-center  py-2 mb-5">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-base-color font-integralcf capitalize">
          Technicians Join Requests
        </h1>
        <div className="h-fit">
          <ReuseSearchInput
            placeholder="Search ..."
            setSearch={setSearchText}
            setPage={setPage}
          />
        </div>
      </div>
      <div
        className="border border-input-color !bg-transparent rounded-lg mt-5"
        style={{ boxShadow: "0px 0px 3px 0.5px #00000010" }}
      >
        <AllTechniciansTable
          data={allTechnicians}
          loading={isFetching}
          showViewModal={showViewUserModal}
          showBlockModal={showBlockModal}
          showUnblockModal={showUnblockModal}
          setPage={setPage}
          page={page}
          total={total}
          limit={limit}
          showStatus={true}
        />
      </div>
      <UserModal
        isViewModalVisible={isViewModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
        handleApprove={handleApprove}
        isReq={true}
      />
      <DeclineModal
        isDeclineModalVisible={isBlockModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
        handleDecline={handleDecline}
      />
      <ApproveModal
        isApproveModalVisible={isUnblockModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
        handleApprove={handleApprove}
        description=" Are You Sure You want to Approve This Technician ?"
      />
    </div>
  );
};

export default AdminAllTechniciansRequest;
