import {
    FiPlus,
    FiMessageSquare,
    FiStar,
    FiTrash2,
    FiSettings,
    FiCode,
    FiBookOpen,
    FiSearch,
} from "react-icons/fi";

const Sidebar = () => {
    return (
        <aside className="w-64 h-screen bg-[#0b1220] text-white
      flex flex-col border-r border-gray-800 p-4">

            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-blue-600
          flex items-center justify-center text-xl">
                    ✦
                </div>

                <div>
                    <h1 className="text-xl font-bold">LUCY AI</h1>
                    <p className="text-xs text-gray-400">
                        Personal AI Assistant
                    </p>
                </div>
            </div>

            {/* New Chat */}
            <button className="flex items-center justify-center gap-2
        bg-blue-600 hover:bg-blue-700 transition
        rounded-xl py-3 mb-6 font-medium">
                <FiPlus size={20} />
                New Chat
            </button>

            {/* Navigation */}
            <nav className="space-y-2">

                <button className="flex items-center gap-3 w-full
          px-3 py-3 rounded-lg bg-blue-600/20 text-blue-400">
                    <FiMessageSquare size={19} />
                    All Chats
                </button>

                <button className="flex items-center gap-3 w-full
          px-3 py-3 rounded-lg text-gray-400
          hover:bg-gray-800 hover:text-white transition">
                    <FiStar size={19} />
                    Favorites
                </button>

                <button className="flex items-center gap-3 w-full
          px-3 py-3 rounded-lg text-gray-400
          hover:bg-gray-800 hover:text-white transition">
                    <FiTrash2 size={19} />
                    Trash
                </button>

            </nav>

            {/* Quick Tools */}
            <div className="mt-8">
                <p className="text-xs text-gray-500 uppercase
          tracking-wider mb-3">
                    Quick Tools
                </p>

                <div className="space-y-2">
                    <button className="flex items-center gap-3 w-full
            px-3 py-3 rounded-lg text-gray-400
            hover:bg-gray-800 hover:text-white">
                        <FiCode size={19} />
                        Code Assistant
                    </button>

                    <button className="flex items-center gap-3 w-full
            px-3 py-3 rounded-lg text-gray-400
            hover:bg-gray-800 hover:text-white">
                        <FiBookOpen size={19} />
                        Study Helper
                    </button>

                    <button className="flex items-center gap-3 w-full
            px-3 py-3 rounded-lg text-gray-400
            hover:bg-gray-800 hover:text-white">
                        <FiSearch size={19} />
                        Research Mode
                    </button>
                </div>
            </div>

            {/* User Profile */}
            <div className="mt-auto border-t border-gray-800 pt-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-600
            flex items-center justify-center font-bold">
                        R
                    </div>

                    <div className="flex-1">
                        <h3 className="text-sm font-semibold">
                            My Account
                        </h3>
                        <p className="text-xs text-gray-500">
                            Free Plan
                        </p>
                    </div>

                    <FiSettings className="text-gray-400 cursor-pointer" />
                </div>
            </div>

        </aside>
    );
};

export default Sidebar;


