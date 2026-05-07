import { useContext, useState } from "react";
// import { Link } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import { toast } from "react-hot-toast";
import { AppContext } from "../../context/AppContext";

const AdminLogin = () => {
  const { navigate, setLoading, loading, axios, setAdmin } =
    useContext(AppContext);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const onChangeHandler = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { data } = await axios.post("/api/auth/admin/login", formData);

      if (data.success) {
        setAdmin(true);
        localStorage.setItem("admin", JSON.stringify(data.admin));
        toast.success(data.message);
        navigate("/admin");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error); // add this to see the real error
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-zinc-950 px-4 relative z-10">
      <form
        onSubmit={handleSubmit}
        className="relative z-20 w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-2xl px-8 py-10 shadow-lg"
      >
        <h1 className="text-3xl font-semibold text-center text-zinc-800 dark:text-white">
          Login
        </h1>

        <p className="text-center text-sm text-zinc-500 mt-2 mb-6">
          Please Login to continue
        </p>

        {/* Name */}

        {/* Email */}
        <div className="flex items-center mt-4 border border-zinc-300 dark:border-zinc-700 rounded-full px-4 h-12 bg-white dark:bg-zinc-800">
          <Mail className="w-5 h-5 text-gray-500 mr-2 shrink-0" />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={onChangeHandler}
            className="w-full bg-transparent outline-none text-sm text-zinc-700 dark:text-zinc-200"
            required
          />
        </div>

        {/* Password */}
        <div className="flex items-center mt-4 border border-zinc-300 dark:border-zinc-700 rounded-full px-4 h-12 bg-white dark:bg-zinc-800">
          <Lock className="w-5 h-5 text-gray-500 mr-2 shrink-0" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            autoComplete="new-password"
            value={formData.password}
            onChange={onChangeHandler}
            className="w-full bg-transparent outline-none text-sm text-zinc-700 dark:text-zinc-200"
            required
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="mt-6 w-full h-12 bg-orange-500 text-white rounded-full hover:opacity-90 transition cursor-pointer"
        >
          {loading ? "loading..." : "Login"}
        </button>

        {/* Footer */}
      </form>
    </div>
  );
};

export default AdminLogin;
