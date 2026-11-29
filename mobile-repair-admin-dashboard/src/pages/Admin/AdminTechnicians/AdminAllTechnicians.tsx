/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import UserModal from "../../../ui/Modal/User/UserModal";
import BlockModal from "../../../ui/Modal/BlockModal";
import UnblockModal from "../../../ui/Modal/UnblockModal";
import ReuseSearchInput from "../../../ui/Form/ReuseSearchInput";
import AllTechniciansTable from "../../../ui/Tables/AllTechniciansTable";
import {
  useBlockAndUnblockTechnicianMutation,
  useGetAllTechniciansQuery,
} from "../../../redux/features/technicians/techniciansApi";
import tryCatchWrapper from "../../../utils/tryCatchWrapper";
import { ITechnician } from "../../../types";

const AdminAllTechnicians = () => {
  const [blockAndUnblockTechnician] = useBlockAndUnblockTechnicianMutation();
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  console.log(searchText);

  const limit = 12;
  const { data, isFetching } = useGetAllTechniciansQuery({
    page,
    limit,
    searchTerm: searchText,
  });

  const allTechnicians: ITechnician[] = data?.data?.result || [];
  const total = data?.data?.meta?.total || 0;

  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [isBlockModalVisible, setIsBlockModalVisible] = useState(false);
  const [isUnblockModalVisible, setIsUnblockModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<any | null>(null);

  const showViewUserModal = (record: any) => {
    setCurrentRecord(record);
    setIsViewModalVisible(true);
  };

  const showBlockModal = (record: any) => {
    setCurrentRecord(record);
    setIsBlockModalVisible(true);
  };
  const showUnblockModal = (record: any) => {
    setCurrentRecord(record);
    setIsUnblockModalVisible(true);
  };

  const handleCancel = () => {
    setIsViewModalVisible(false);
    setIsBlockModalVisible(false);
    setIsUnblockModalVisible(false);
    setCurrentRecord(null);
  };

  const handleBlock = async (record: any) => {
    const res = await tryCatchWrapper(
      blockAndUnblockTechnician,
      { params: record._id },
      "Blocking..."
    );

    if (res) {
      handleCancel();
    }
  };
  const handleUnblock = async (record: any) => {
    const res = await tryCatchWrapper(
      blockAndUnblockTechnician,
      { params: record._id },
      "Unblocking..."
    );

    if (res) {
      handleCancel();
    }
  };
  return (
    <div className=" min-h-[90vh]">
      <div className="flex justify-between items-center  py-2 mb-5">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-base-color font-integralcf capitalize">
          All Technicians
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
        />
      </div>
      <UserModal
        isViewModalVisible={isViewModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />
      <BlockModal
        isBlockModalVisible={isBlockModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
        handleBlock={handleBlock}
        description=" Are You Sure You want to Block This User ?"
      />
      <UnblockModal
        isUnblockModalVisible={isUnblockModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
        handleUnblock={handleUnblock}
        description=" Are You Sure You want to Unblock This User ?"
      />
    </div>
  );
};

export default AdminAllTechnicians;
