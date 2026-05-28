import React from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";
import CustomTable from "../ui/table/CustomTable";
// import { FaPlusCircle } from "react-icons/fa";
import SelectInput from "../ui/SelectInput";
import TextInput from "../ui/TextInput";
import { Formik, Form } from "formik";
import * as Yup from "yup";

// Define the type for a Dependent record
interface DependentApi {
  id: number;
  name: string;
  relation: string;
  dob: string;
  gender: string;
  status: string;
  member: {
    employee_code: string;
    ecard_url: string;
  };
}

interface DependentsCardProps {
  dependent: DependentApi[];
}

const DependentsCard: React.FC<DependentsCardProps> = ({ dependent }) => {
  // const { isOpen, openModal, closeModal } = useModal();
  const { isOpen, closeModal } = useModal();
  // const [isFilterVisible, setIsFilterVisible] = useState(false);

  const initialValues = {
    dependent_name: "",
    relation: "",
    age: "",
  };

  const validationSchema = Yup.object({
    dependent_name: Yup.string().required("Name is required"),
    relation: Yup.string().required("Relation is required"),
    age: Yup.string().required("Age is required"),
  });

  function calculateAge(dob: string): number {
  const birthDate = new Date(dob);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  // adjust if birthday hasn't happened yet this year
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  return age;
}

  // Table Columns
  const columns = [
    {
      header: "Name",
      accessor: "name",
      render: (_: string, row: DependentApi) => row.name,
    },
    {
      header: "Relation",
      accessor: "relation",
      render: (_: string, row: DependentApi) => row.relation,
    },
    {
      header: "Age",
      accessor: "dob",
      render: (_: string, row: DependentApi) =>
      row.dob ? calculateAge(row.dob) : "-",
    },
  ];


  const handleSubmit = (values: typeof initialValues) => {
    console.log("Submitted Dependent:", values);
    alert("Dependent added/updated successfully! (check console)");
  };

  return (
    <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
            Dependents
          </h4>
        </div>

        {/* <button
          onClick={openModal}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-theme-xs hover:bg-gray-50 hover:text-gray-800 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-white/[0.03] dark:hover:text-gray-200 lg:inline-flex lg:w-auto"
        >
          <FaPlusCircle />
          Add New
        </button> */}
      </div>

      {/* Table Section */}
      <div className="mt-6">
        <CustomTable columns={columns} data={dependent} />
      </div>

      {/* Modal for Add/Edit */}
      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[600px] m-4">
        <div className="relative w-full max-w-[600px] rounded-3xl bg-white p-6 dark:bg-gray-900">
          <h4 className="mb-4 text-xl font-semibold text-gray-800 dark:text-white/90">
            Add / Edit Dependent
          </h4>
          {/* Form placeholder */}
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            <Form>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 mb-6">
                <SelectInput
                  label="Relation"
                  name="relation"
                  required
                  options={["Option 1", "Option 2"]}
                />
                <TextInput
                  label="Dependent Name" // changed label
                  name="dependent_name"
                  placeholder="Enter Dependent name"
                />
                <TextInput
                  label="Age" // changed label
                  name="age"
                  placeholder="Enter Dependent age"
                />
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <Button size="sm" variant="outline" onClick={closeModal}>
                  Close
                </Button>
                <Button size="sm" onClick={closeModal}>
                  Save
                </Button>
              </div>
            </Form>
          </Formik>
        </div>
      </Modal>
    </div>
  );
};

export default DependentsCard;
