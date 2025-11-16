import { Loader2, Mail, MessageSquare, Send, User } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import toast, { Toaster } from "react-hot-toast";

interface IFormDataType {
  name: string;
  email: string;
  message: string;
}

const App = () => {
  const [formData, setFormData] = useState<IFormDataType>({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleTextareaChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const GAS_URL = import.meta.env.VITE_GAS_URL;

      await fetch(GAS_URL, {
        method: "POST",
        mode: "no-cors",
        cache: "no-cache",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contectData: formData,
        }),
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
      setIsLoading(false);
      toast.success("Send message successfully");
    } catch (error) {
      console.error(error);
      setIsLoading(false);
      toast.error("Failed to send message!!");
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-linear-to-br from-[#000000] to-[#212121] px-6">
      <section className="p-6 rounded-xl bg-card w-full max-w-3xl space-y-6">
        <header className="flex flex-col">
          <h1 className="text-2xl sm:text-3xl font-bold text-primary">
            Contact Us
          </h1>
          <p className="text-sm: sm:text-base text-gray">
            Fill out the form below to contect us
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* User */}
            <label className="relative">
              <input
                type="text"
                name="name"
                value={formData.name}
                placeholder="Name"
                onChange={handleInputChange}
                className="w-full ps-10 py-2 bg-input rounded-md outline-none border border-transparent hover:border-primary placeholder:text-gray placeholder:text-sm text-light duration-300"
                required
              />
              <User className="text-primary size-5 absolute top-2.5 left-2" />
            </label>

            {/* Email */}
            <label className="relative">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full ps-10 py-2 bg-input rounded-md outline-none border border-transparent hover:border-primary placeholder:text-gray placeholer:text-sm text-light duration-300"
                required
              />
              <Mail className="text-primary size-5 absolute top-2.5 left-2" />
            </label>
          </div>

          {/* TextArea */}
          <div className="relative">
            <textarea
              name="message"
              id="message"
              value={formData.message}
              placeholder="Message"
              onChange={handleTextareaChange}
              className="w-full ps-10 min-h-30 py-2 bg-input rounded-md outline-none border border-transparent hover:border-primary placeholder:text-gray placeholer:text-sm text-light duration-300"
            ></textarea>
            <MessageSquare className="text-primary size-5 absolute top-2.5 left-2" />
          </div>

          <button className="w-full flex justify-center py-3 rounded-md bg-primary hover:bg-primary-dark transform ease-in-out transition-all hover:-translate-y-1 active:translate-y-0 duration-300 cursor-pointer">
            {isLoading ? (
              <Loader2 className="size-5 animate-spin text-light" />
            ) : (
              <p className="flex justify-center items-center gap-2 font-semibold text-lg">
                Send message{" "}
                <span>
                  <Send className="size-5" />
                </span>
              </p>
            )}
          </button>
        </form>
      </section>
      <Toaster />
    </div>
  );
};

export default App;
