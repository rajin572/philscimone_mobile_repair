/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import DeleteModal from "../../ui/Modal/DeleteModal";
import AdminManagePricesTable from "../../ui/Tables/AdminManagePricesTable";
import ReuseButton from "../../ui/Button/ReuseButton";
import AddManagePriceModal from "../../ui/Modal/ManagePrice/AddManagePriceModal";
import EditManagePriceModal from "../../ui/Modal/ManagePrice/EditManagePriceModal";
import {
  useDeletePriceMutation,
  useGetAllPricesQuery,
} from "../../redux/features/prices/pricesApi";
import tryCatchWrapper from "../../utils/tryCatchWrapper";

const AdminManagePrices = () => {
  const [page, setPage] = useState(1);
  const [deletePrice] = useDeletePriceMutation();
  const limit = 12;

  const { data, isFetching } = useGetAllPricesQuery({});
  const allPrices = data?.data || [];

  const [isAddModalVisible, setIsAddModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [currentRecord, setCurrentRecord] = useState<any | null>(null);

  const showAddUserModal = () => setIsAddModalVisible(true);

  const showEditUserModal = (record: any) => {
    setCurrentRecord(record);
    setIsEditModalVisible(true);
  };

  const showDeleteModal = (record: any) => {
    setCurrentRecord(record);
    setIsDeleteModalVisible(true);
  };

  const handleCancel = () => {
    setIsAddModalVisible(false);
    setIsEditModalVisible(false);
    setIsDeleteModalVisible(false);
    setCurrentRecord(null);
  };

  const handleDelete = async (data: any) => {
    const res = await tryCatchWrapper(
      deletePrice,
      { params: data?._id },
      "Deleting..."
    );

    if (res?.statusCode === 200) {
      handleCancel();
    }
  };

  return (
    <div className=" min-h-[90vh]">
      <div className="flex justify-between items-center  py-2 mb-5">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-base-color font-integralcf capitalize">
          Manage Prices
        </h1>
      </div>

      <div className="flex justify-end">
        <ReuseButton
          className="w-fit"
          variant="secondary"
          onClick={showAddUserModal}
        >
          Add New Price
        </ReuseButton>
      </div>

      <div
        className="border border-input-color !bg-transparent rounded-lg mt-5"
        style={{ boxShadow: "0px 0px 3px 0.5px #00000010" }}
      >
        <AdminManagePricesTable
          data={allPrices}
          loading={isFetching}
          showEditModal={showEditUserModal}
          showDeleteModal={showDeleteModal}
          setPage={setPage}
          page={page}
          total={allPrices?.length || 0}
          limit={limit}
        />
      </div>
      <AddManagePriceModal
        isAddModalVisible={isAddModalVisible}
        handleCancel={handleCancel}
      />
      <EditManagePriceModal
        isEditModalVisible={isEditModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />

      <DeleteModal
        isDeleteModalVisible={isDeleteModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
        handleDelete={handleDelete}
      />
    </div>
  );
};

export default AdminManagePrices;
