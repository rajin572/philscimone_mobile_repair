/* eslint-disable @typescript-eslint/no-explicit-any */
import JoditEditor from "jodit-react";
import { useEffect, useRef, useState } from "react";
import ReuseButton from "../../../ui/Button/ReuseButton";
import Loading from "../../../ui/Loading";
import {
  useGetStaticContentQuery,
  useUpdateStaticContentMutation,
} from "../../../redux/features/dashboard/dashboardApi";
import tryCatchWrapper from "../../../utils/tryCatchWrapper";
// import { toast } from "sonner";
// import Loading from "../../../ui/Loading";

const CustomerResponsibilityPage = () => {
  const { data, isFetching } = useGetStaticContentQuery({});
  const [updateStaticContent] = useUpdateStaticContentMutation();
  const editor = useRef(null);
  const [content, setContent] = useState("");
  const response = data?.data?.find(
    (item: any) => item?.key === "customerResponsibilities"
  );

  useEffect(() => {
    if (data) {
      setContent(response?.content);
    }
  }, [data, response?.content]);

  const handleOnSave = async () => {
    const data = {
      key: "customerResponsibilities",
      content: content,
    };
    await tryCatchWrapper(
      updateStaticContent,
      { body: data },
      "Updating Customer Responsibilities..."
    );
  };

  if (isFetching) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <Loading />
      </div>
    );
  }
  return (
    <div className=" min-h-[90vh]  rounded-xl">
      <div className="bg-secondary-color w-full flex items-center p-5 mb-10  rounded-tl-xl rounded-tr-xl">
        <p className="text-2xl text-primary-color font-semibold">
          Customer Responsibilities
        </p>
      </div>
      <div className=" flex justify-center items-center">
        <div className="w-full">
          <div className="">
            <JoditEditor
              ref={editor}
              value={content}
              config={{ height: 500, theme: "dark", readonly: false }}
              onBlur={(newContent) => setContent(newContent)}
            />
          </div>
          <ReuseButton
            htmlType="button"
            onClick={handleOnSave}
            variant="secondary"
            className="w-full mt-4"
          >
            Save
          </ReuseButton>
        </div>
      </div>
    </div>
  );
};
export default CustomerResponsibilityPage;
