/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import ReuseSearchInput from "../../ui/Form/ReuseSearchInput";
import UserModal from "../../ui/Modal/User/UserModal";
import AllCustomerManagementTable from "../../ui/Tables/AllCustomerManagementTable";
import {
  useDeleteOrdersMutation,
  useGetAllOrdersQuery,
} from "../../redux/features/order/orderApi";
import { IServiceRequest } from "../../types";
import CancleModal from "../../ui/Modal/CancleModal";
import tryCatchWrapper from "../../utils/tryCatchWrapper";

const AdminAllCustomerManagement = () => {
  const [cancleOrder] = useDeleteOrdersMutation();
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");

  const limit = 12;
  const { data, isFetching } = useGetAllOrdersQuery({
    page,
    limit,
    searchTerm: searchText,
  });

  const allOrders: IServiceRequest[] = data?.data?.result || [];
  const total = data?.data?.meta?.total || 0;

  const [isViewModalVisible, setIsViewModalVisible] = useState(false);
  const [isCancleModalVisible, setIsCancleModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<IServiceRequest | null>(
    null
  );

  const showViewUserModal = (record: IServiceRequest) => {
    setCurrentRecord(record);
    setIsViewModalVisible(true);
  };

  const showCancleModal = (record: IServiceRequest) => {
    setCurrentRecord(record);
    setIsCancleModalVisible(true);
  };

  const handleCancel = () => {
    setIsViewModalVisible(false);
    setIsCancleModalVisible(false);
    setCurrentRecord(null);
  };

  const handleCancleOrder = async (record: IServiceRequest) => {
    const res = await tryCatchWrapper(
      cancleOrder,
      { params: record._id },
      "Cancelling..."
    );

    if (res) {
      handleCancel();
    }
  };

  return (
    <div className=" min-h-[90vh]">
      <div className="flex justify-between items-center  py-2 mb-5">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-base-color font-integralcf capitalize">
          Customers Management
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
        <AllCustomerManagementTable
          data={allOrders}
          loading={isFetching}
          showViewModal={showViewUserModal}
          showCancleModal={showCancleModal}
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
      <CancleModal
        isCancleModalVisible={isCancleModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
        handleCancleReq={handleCancleOrder}
      />
    </div>
  );
};

export default AdminAllCustomerManagement;
