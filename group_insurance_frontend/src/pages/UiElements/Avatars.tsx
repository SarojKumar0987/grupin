import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import ComponentCard from "../../components/common/ComponentCard";
import Avatar from "../../components/ui/avatar/Avatar";
import PageMeta from "../../components/common/PageMeta";
import user_img from "../../images/user/user-01.jpg";

export default function Avatars() {
  return (
    <>
      <PageMeta
        title="React.js Avatars Dashboard | TailAdmin - React.js Admin Dashboard Template"
        description="This is React.js Avatars Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Avatars" />
      <div className="space-y-5 sm:space-y-6">
        <ComponentCard title="Default Avatar">
          {/* Default Avatar (No Status) */}
          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Avatar src={user_img} size="xsmall" />
            <Avatar src={user_img} size="small" />
            <Avatar src={user_img} size="medium" />
            <Avatar src={user_img} size="large" />
            <Avatar src={user_img} size="xlarge" />
            <Avatar src={user_img} size="xxlarge" />
          </div>
        </ComponentCard>
        <ComponentCard title="Avatar with online indicator">
          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Avatar src={user_img} size="xsmall" status="online" />
            <Avatar src={user_img} size="small" status="online" />
            <Avatar src={user_img} size="medium" status="online" />
            <Avatar src={user_img} size="large" status="online" />
            <Avatar src={user_img} size="xlarge" status="online" />
            <Avatar src={user_img} size="xxlarge" status="online" />
          </div>
        </ComponentCard>
        <ComponentCard title="Avatar with Offline indicator">
          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Avatar src={user_img} size="xsmall" status="offline" />
            <Avatar src={user_img} size="small" status="offline" />
            <Avatar src={user_img} size="medium" status="offline" />
            <Avatar src={user_img} size="large" status="offline" />
            <Avatar src={user_img} size="xlarge" status="offline" />
            <Avatar src={user_img} size="xxlarge" status="offline" />
          </div>
        </ComponentCard>{" "}
        <ComponentCard title="Avatar with busy indicator">
          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Avatar src={user_img} size="xsmall" status="busy" />
            <Avatar src={user_img} size="small" status="busy" />
            <Avatar src={user_img} size="medium" status="busy" />
            <Avatar src={user_img} size="large" status="busy" />
            <Avatar src={user_img} size="xlarge" status="busy" />
            <Avatar src={user_img} size="xxlarge" status="busy" />
          </div>
        </ComponentCard>
      </div>
    </>
  );
}
