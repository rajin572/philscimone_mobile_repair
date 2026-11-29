/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import DeleteModal from "../../ui/Modal/DeleteModal";
import ReuseButton from "../../ui/Button/ReuseButton";
import AddAdminModal from "../../ui/Modal/Admin/AddAdminModal";
import EditAdminModal from "../../ui/Modal/Admin/EditAdminModal";
import AdminAllAdminsManagementTable from "../../ui/Tables/AdminAllAdminsManagementTable";
import {
  useDeleteAdminMutation,
  useGetAllAdminsQuery,
} from "../../redux/features/profile/profileApi";
import tryCatchWrapper from "../../utils/tryCatchWrapper";

const AdminAllAdminsManagement = () => {
  const [deleteAdmin] = useDeleteAdminMutation();
  const [page, setPage] = useState(1);

  const limit = 12;

  const { data, isFetching } = useGetAllAdminsQuery({});

  const allAdmins: any[] = data?.data || [];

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

  const handleDeleteAdmin = async (record: any) => {
    const res = await tryCatchWrapper(
      deleteAdmin,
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
          Manage Admin
        </h1>
      </div>

      <div className="flex justify-end">
        <ReuseButton
          className="w-fit"
          variant="secondary"
          onClick={showAddUserModal}
        >
          Add New Admin
        </ReuseButton>
      </div>

      <div
        className="border border-input-color !bg-transparent rounded-lg mt-5"
        style={{ boxShadow: "0px 0px 3px 0.5px #00000010" }}
      >
        <AdminAllAdminsManagementTable
          data={allAdmins}
          loading={isFetching}
          showEditModal={showEditUserModal}
          showDeleteModal={showDeleteModal}
          setPage={setPage}
          page={page}
          total={allAdmins.length}
          limit={limit}
        />
      </div>
      <AddAdminModal
        isAddModalVisible={isAddModalVisible}
        handleCancel={handleCancel}
      />
      <EditAdminModal
        isEditModalVisible={isEditModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
      />

      <DeleteModal
        isDeleteModalVisible={isDeleteModalVisible}
        handleCancel={handleCancel}
        currentRecord={currentRecord}
        handleDelete={handleDeleteAdmin}
      />
    </div>
  );
};

export default AdminAllAdminsManagement;
