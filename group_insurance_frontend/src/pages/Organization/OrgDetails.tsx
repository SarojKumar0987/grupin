import Breadcrumb from '../../components/ui/Breadcrumb/Breadcrumb'
import { IoShareOutline } from "react-icons/io5";

const detailsToShow = [
    { label: "Name", value: "Antworks" },
    { label: "Address", value: "Sector 49" },
    { label: "Email address", value: "randomuser@pimjo.com" },
    { label: "Phone", value: "+09 363 398 46" },
    { label: "Contact Person", value: "Team Manager" },
]
const OrgDetails = () => {
    return (
        <div>
            <Breadcrumb pageName="Organization Details" />
            <div className='rounded-2xl border p-5 dark:border-gray-800 lg:p-6'>
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90 lg:mb-6">
                            Organization Information
                        </h4>

                        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-7 2xl:gap-x-32">
                            {detailsToShow.map((detail) => (
                                <div key={detail.label}>
                                    <p className="mb-2 text-xs leading-normal text-gray-500 dark:text-gray-400">
                                        {detail.label}
                                    </p>
                                    <p className="text-sm font-medium text-gray-800 dark:text-white/90">
                                        {detail.value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='flex-col justify-center items-center'>
                        <div className='flex justify-center'>
                            <img src="" alt="" className='h-70' />
                        </div>
                        <div className='mt-4 flex justify-center'>
                            <button className='flex items-center gap-2 border-2 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800'>
                                <IoShareOutline />
                                Share
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default OrgDetails
