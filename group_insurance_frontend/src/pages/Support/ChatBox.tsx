import { useNavigate, useParams } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import moment from "moment";
import { IoArrowBack } from "react-icons/io5";
import { HiPaperClip } from "react-icons/hi";
import DefaultImg from "../../images/logo/Default_User.jpg";
import { IMG_URL } from "../../utils/siteConfig";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/storeRout";
import { fetchTicketById } from "../../store/slices/Auth/TicketGetByTicketIdSlice";
import { authApi } from "../../utils/api";
import { toast } from "react-toastify";
import { getRoleTitle } from "../../utils/CommonUtilityFunction";

const ChatBox = () => {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { data: ticketData } = useSelector(
    (state: RootState) => state.fetchTicketById
  );

  const userType = Number(localStorage.getItem("user_type")) || 1;

  const role = getRoleTitle();

  // local states
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const userProfile = JSON.parse(localStorage.getItem("user_profile") || "{}");
  const loggedInUserId = userProfile.id;

  // Fetch ticket by ID
  useEffect(() => {
    if (id) {
      dispatch(fetchTicketById(Number(id)));
    }
  }, [dispatch, id]);

  // Sync ticket replies + status
  useEffect(() => {
    if (ticketData?.replies) {
      const mapped = ticketData.replies.map((msg: any) => {
        const isMe = msg.user?.id === loggedInUserId;

        return {
          sender: isMe ? "me" : "them",
          text: msg.message,
          attachment: msg.attachment,
          time: moment(msg.updated_at).calendar(),
          label: isMe
            ? "You"
            : msg.user?.role === "super_admin"
            ? "Admin"
            : msg.user?.role === "support"
            ? "Support"
            : msg.user?.role === "org_admin"
            ? "Org. Admin"
            : "Employee", // default if role not found
        };
      });

      setMessages(mapped);
      setSelectedStatus(ticketData.status);
    }
  }, [ticketData]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Send message with optional attachment
  const sendMessage = async () => {
    if (!input.trim() && !attachment) return;

    const messageText = input.trim();

    // Optimistic UI update
    setMessages((prev) => [
      ...prev,
      {
        sender: "me",
        text: messageText || attachment?.name,
        time: moment().format("hh:mm A"),
        label: "You",
        attachment: attachment || null,
      },
    ]);

    try {
      const formData = new FormData();
      formData.append("message", messageText);
      if (attachment) formData.append("attachment", attachment);

      const response = await authApi.post(
        `/user/tickets/${ticketData?.id}/reply`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (response.status === 200 || response.status === 201) {
        dispatch(fetchTicketById(Number(id)));
      }
    } catch (error: any) {
      console.error("error", error);
      toast.error(error.message || "Failed to send message");
    }

    setInput("");
    setAttachment(null);
  };

  // Status options logic
  const getStatusOptions = () => {
    if (userType === 1) {
      if (selectedStatus === "open") return ["open", "closed"];
      if (selectedStatus === "closed") return ["closed", "open"];
    } else if (userType === 2) {
      if (selectedStatus === "open") return ["open", "in_progress", "closed"];
      if (selectedStatus === "in_progress") return ["in_progress", "closed"];
      if (selectedStatus === "closed") return ["closed", "open"];
    }
    return [];
  };

  const statusOptions = getStatusOptions();

  // Change ticket status
  const changeTicketStatus = async (newStatus: string) => {
    setSelectedStatus(newStatus);
    setShowStatusDropdown(false);

    try {
      const response = await authApi.patch(
        `/user/tickets/${ticketData?.id}/status`,
        { status: newStatus }
      );

      if (response.status === 200 || response.status === 201) {
        dispatch(fetchTicketById(Number(id)));
      }
    } catch (error: any) {
      console.error("error", error);
      toast.error(error.message || "Failed to update status");
      dispatch(fetchTicketById(Number(id)));
    }
  };

  return (
    <div
      className="mx-auto mt-6 p-4 sm:p-6 bg-white rounded-2xl shadow-lg dark:bg-boxdark dark:border dark:border-strokedark transition-all 
      h-[calc(100vh)] sm:h-[calc(100vh-10rem)] lg:h-[calc(100vh-12rem)] 
      overflow-hidden flex flex-col"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <button
          onClick={() => navigate("/app/support/tickets")}
          className="flex items-center gap-1 text-sm text-primary border border-primary px-3 py-1.5 rounded-md hover:bg-primary hover:text-white transition-colors"
        >
          <IoArrowBack className="text-base" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-3">
          <img
            src={DefaultImg}
            alt="User"
            className="h-12 w-12 rounded-full border-2 border-primary"
          />
          <span className="text-lg sm:text-xl font-semibold text-black dark:text-white">
            Ticket #{ticketData?.id}
          </span>
        </div>
      </div>

      {/* Ticket Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 text-sm sm:text-base text-gray-700 dark:text-gray-300">
        <div className="flex items-center gap-2 col-span-1 sm:col-span-2 lg:col-span-1">
          <strong>Status:</strong>
          <span className="font-medium capitalize">{selectedStatus}</span>
          {(role === "super_admin" || role === "support") && (
            <button
              onClick={() => setShowStatusDropdown(!showStatusDropdown)}
              className="text-xs bg-blue-400 text-white px-2 py-1 rounded-md hover:bg-primary-dark transition"
            >
              Change
            </button>
          )}
        </div>
        <div>
          <strong>Subject:</strong> {ticketData?.subject}
        </div>
        <div>
          <strong>Category:</strong> {ticketData?.category}
        </div>
        <div>
          <strong>Priority:</strong> {ticketData?.priority}
        </div>
        {showStatusDropdown && (
          <div className="col-span-full">
            <select
              value={selectedStatus}
              onChange={(e) => changeTicketStatus(e.target.value)}
              className="mt-2 w-full sm:w-64 border px-3 py-2 rounded-md bg-white dark:bg-form-input dark:text-white dark:border-strokedark"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="mb-6">
        <strong>Description:</strong> {ticketData?.description}
      </div>

      {/* Chat Messages */}
      <div className="h-[400px] overflow-y-auto border rounded-2xl p-4 mb-6 bg-gray-50 dark:bg-meta-4 dark:border-strokedark">
        {messages.length === 0 ? (
          <p className="text-center text-gray-500 dark:text-gray-300">
            No replies yet
          </p>
        ) : (
          messages.map((msg, idx) => {
            const isLast = idx === messages.length - 1;
            return (
              <div
                key={idx}
                ref={isLast ? messagesEndRef : null}
                className={`mb-4 max-w-[85%] ${
                  msg.sender === "me" ? "ml-auto text-right" : "text-left"
                }`}
              >
                <div className="text-xs text-gray-500 mb-1 dark:text-gray-300">
                  {msg.label} • {msg.time}
                </div>
                <div
                  className={`inline-block p-4 rounded-2xl shadow-sm ${
                    msg.sender === "me"
                      ? "bg-blue-500 text-white"
                      : "bg-white text-black dark:bg-gray-700 dark:text-white"
                  }`}
                >
                  {msg.text && <div>{msg.text}</div>}
                  {msg.attachment && typeof msg.attachment === "string" && (
                    <a
                      href={`${IMG_URL}/${msg.attachment}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mt-2"
                    >
                      {/\.(jpg|jpeg|png|gif)$/i.test(msg.attachment) ? (
                        <img
                          src={`${IMG_URL}/${msg.attachment}`}
                          alt="attachment"
                          className="max-h-40 rounded border mt-1"
                        />
                      ) : (
                        <span className="text-sm underline text-blue-600 dark:text-blue-400">
                          View Attachment
                        </span>
                      )}
                    </a>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Message Input */}
      <form
        className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center"
        onSubmit={async (e) => {
          e.preventDefault();
          await sendMessage();
        }}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => setAttachment(e.target.files?.[0] || null)}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="p-2 text-lg rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
          title="Attach file"
        >
          <HiPaperClip />
        </button>
        <input
          type="text"
          className="flex-1 border rounded-lg px-4 py-2 dark:bg-form-input dark:border-strokedark dark:text-white"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-primary-dark transition"
        >
          Send
        </button>
      </form>

      {attachment && (
        <div className="mt-3 text-sm text-green-600 dark:text-green-400 flex items-center gap-2">
          <strong>{attachment.name}</strong>
          <button
            className="text-red-500 hover:text-red-700"
            onClick={() => setAttachment(null)}
          >
            ✖
          </button>
        </div>
      )}
    </div>
  );
};

export default ChatBox;
