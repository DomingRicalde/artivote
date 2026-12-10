import { Link } from "react-router";
import { Bell, CircleUser, Heart, Search } from "lucide-react";

export const Navbar = () => {
    return (
        <div className="shadow-sm">
            <div className="flex flex-row items-center gap-4 justify-between w-full container mx-auto py-4 max-w-300">
                {/* logo */}
                <Link
                    className="text-lg uppercase font-black text-black flex flex-row items-center gap-2"
                    to="/"
                >
                    <div className="w-8 h-8 bg-violet-600 rounded-lg"></div>
                    Artivote
                </Link>

                {/* page routes */}
                <div className="flex flex-row items-center gap-2 grow">
                    <Link
                        className="text-xs font-bold text-gray-500 px-4 py-2 hover:text-violet-600"
                        to="/explore"
                    >
                        Explore
                    </Link>
                    <Link
                        className="text-xs font-bold text-gray-500 px-4 py-2 hover:text-violet-600"
                        to="/competitions"
                    >
                        Competitions
                    </Link>
                    <Link
                        className="text-xs font-bold text-gray-500 px-4 py-2 hover:text-violet-600"
                        to="/artists"
                    >
                        Artists
                    </Link>
                    <Link
                        className="text-xs font-bold text-gray-500 px-4 py-2 hover:text-violet-600"
                        to="/marketplace"
                    >
                        Marketplace
                    </Link>
                </div>

                {/* user actions */}
                <div className="flex flex-row items-center gap-2">
                    <div className="flex flex-row items-center gap-2 bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 group">
                        <Search size={16} />
                        <input
                            type="text"
                            placeholder="Search design..."
                            className="bg-transparent border-none focus:outline-none text-xs"
                        />
                    </div>
                    <Link
                        to="/"
                        className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-violet-600/25"
                    >
                        <Bell size={16} />
                    </Link>
                    <Link
                        to="/"
                        className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-violet-600/25"
                    >
                        <Heart size={16} />
                    </Link>
                    <Link
                        to="/"
                        className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-violet-600/25"
                    >
                        <CircleUser size={16} />
                    </Link>
                </div>
            </div>
        </div>
    );
};
