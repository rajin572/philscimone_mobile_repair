/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { Space, Tag, Tooltip } from "antd";
import { GoEye } from "react-icons/go";
import { CgUnblock } from "react-icons/cg";
import { MdBlock } from "react-icons/md";
import ReuseTable from "../../utils/ReuseTable";
import { formatDate } from "../../utils/dateFormet";
import { GiCheckMark } from "react-icons/gi";
import { GrClose } from "react-icons/gr";

// Define the type for the props
interface AllTechniciansTableProps {
  data: any[]; // Replace `unknown` with the actual type of your data array
  loading: boolean;
  showStatus?: boolean;
  showViewModal: (record: any) => void; // Function to handle viewing a user
  showBlockModal: (record: any) => void; // Function to handle blocking a user
  showUnblockModal: (record: any) => void; // Function to handle unblocking a user
  setPage: (page: number) => void; // Function to handle pagination
  page: number;
  total: number;
  limit: number;
}

const AllTechniciansTable: React.FC<AllTechniciansTableProps> = ({
  data,
  loading,
  showStatus = false,
  showViewModal,
  showBlockModal,
  showUnblockModal,
  setPage,
  page,
  total,
  limit,
}) => {
  const columns = [
    {
      title: "Serial ID",
      dataIndex: "id",
      key: "id",
      render: (_: unknown, __: unknown, index: number) =>
        page * limit - limit + index + 1,
    },
    { title: "Name", dataIndex: "name", key: "name" },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Phone", dataIndex: "phone", key: "phone" },
    { title: "Address", dataIndex: "address", key: "address" },
    {
      title: "Date/Time",
      dataIndex: "date",
      key: "date",
      render: (date: string) => formatDate(date),
    },
    ...(showStatus
      ? [
          {
            title: "Status",
            dataIndex: "adminVerified",
            key: "adminVerified",
            render: (text: string) => (
              <Tag
                className="!capitalize"
                color={text === "pending" ? "yellow" : "green"}
              >
                {text}
              </Tag>
            ),
          },
        ]
      : [
          {
            title: "Status",
            dataIndex: "isBlocked",
            key: "isBlocked",
            render: (text: boolean) => (
              <Tag color={text === true ? "red" : "green"}>
                {text ? "Blocked" : "Active"}
              </Tag>
            ),
          },
        ]),
    ...(showStatus
      ? [
          {
            title: "Action",
            key: "action",
            render: (_: unknown, record: any) => (
              <Space size="middle">
                {/* View Details Tooltip */}
                <Tooltip placement="right" title="View Details">
                  <button
                    className="!p-0 !bg-transparent !border-none !text-secondary-color cursor-pointer"
                    onClick={() => showViewModal(record)}
                  >
                    <GoEye style={{ fontSize: "24px" }} />
                  </button>
                </Tooltip>

                {/* Block User Tooltip */}

                <Tooltip placement="left" title=" Approve this Technician">
                  <button
                    className="!p-0 !bg-transparent !border-none !text-base-color cursor-pointer"
                    onClick={() => showUnblockModal(record)}
                  >
                    <GiCheckMark
                      className="text-success-color"
                      style={{ fontSize: "24px" }}
                    />
                  </button>
                </Tooltip>

                <Tooltip placement="left" title="Reject this Technician">
                  <button
                    className="!p-0 !bg-transparent !border-none !text-error-color cursor-pointer"
                    onClick={() => showBlockModal(record)}
                  >
                    <GrClose
                      className="text-error-color"
                      style={{ fontSize: "24px" }}
                    />
                  </button>
                </Tooltip>
              </Space>
            ),
            align: "center",
          },
        ]
      : [
          {
            title: "Action",
            key: "action",
            render: (_: unknown, record: any) => (
              <Space size="middle">
                {/* View Details Tooltip */}
                <Tooltip placement="right" title="View Details">
                  <button
                    className="!p-0 !bg-transparent !border-none !text-secondary-color cursor-pointer"
                    onClick={() => showViewModal(record)}
                  >
                    <GoEye style={{ fontSize: "24px" }} />
                  </button>
                </Tooltip>

                {/* Block User Tooltip */}

                {record.isBlocked ? (
                  <Tooltip placement="left" title="Unblock this User">
                    <button
                      className="!p-0 !bg-transparent !border-none !text-base-color cursor-pointer"
                      onClick={() => showUnblockModal(record)}
                    >
                      <CgUnblock style={{ fontSize: "24px" }} />
                    </button>
                  </Tooltip>
                ) : (
                  <Tooltip placement="left" title="Block this User">
                    <button
                      className="!p-0 !bg-transparent !border-none !text-error-color cursor-pointer"
                      onClick={() => showBlockModal(record)}
                    >
                      <MdBlock style={{ fontSize: "24px" }} />
                    </button>
                  </Tooltip>
                )}
              </Space>
            ),
            align: "center",
          },
        ]),
  ];

  return (
    <ReuseTable
      columns={columns}
      data={data}
      loading={loading}
      setPage={setPage}
      total={total}
      limit={limit}
      page={page}
      keyValue={"email"}
      rowClassName={(record) =>
        record.isBlocked ? "!bg-secondary-color/20" : ""
      } // Tailwind class for red background
    />
  );
};

export default AllTechniciansTable;
