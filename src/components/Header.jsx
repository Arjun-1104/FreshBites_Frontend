import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";
import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { FaClockRotateLeft } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import { FaBagShopping } from "react-icons/fa6";
import { FaUser } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useRef } from "react";
import {
  handleActiveNav,
  setIsMember,
  searchFilter,
  setSignIn,
  setSearchOpen,
} from "../app/featuresSlice";
import { assets } from "../assets/frontend_assets/assets";
import { headerData as navigation } from "../data/data";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function Header() {
  const inputValue = useRef(null);
  const { activeNav, cartItem, isMember, searchDisplayItems, isSearchOpen } =
    useSelector((state) => state.feature);
  const dispatch = useDispatch();
  const nevigate = useNavigate();

  const handleSearch = (value) => {
    if (value === "") {
      inputValue.current.value = "";
    }
    dispatch(searchFilter(value.toLowerCase()));
  };

  return (
    <Disclosure
      as="nav"
      className="z-50 fixed top-0 bg-white w-full mr-35 left-0"
    >
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <div className="absolute inset-y-0 right-0 flex items-center sm:hidden">
            {/* Mobile menu button*/}
            <DisclosureButton className="group relative inline-flex p-2 items-center justify-center rounded-md text-gray-400 hover:bg-white/5 hover:text-black cursor-pointer">
              <Bars3Icon
                aria-hidden="true"
                className="block size-8 group-data-open:hidden"
              />
              <XMarkIcon
                aria-hidden="true"
                className="hidden size-8 group-data-open:block "
              />
            </DisclosureButton>
          </div>
          <Link to="/">
            <div className="flex shrink-0 items-center">
              <img
                alt="FreshBites"
                src="../freshBite_imgsvg.svg"
                className="h-8 w-auto"
              />
            </div>
          </Link>
          <div className="hidden sm:ml-6 sm:block">
            <div className="flex space-x-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.to}
                  onClick={() => dispatch(handleActiveNav(item.name))}
                  className={classNames(
                    activeNav === item.name &&
                      "border-0 border-b-2 text-orange-500",
                    "py-1 text-xs sm:font-semibold lg:text-lg hover:text-orange-500"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* search box */}
          {isSearchOpen && (
            <div className="bg-neutral-50 rounded-xl fixed w-[95%] sm:w-[60%] md:w-[50%] lg:max-w-[500px] right-4 mx-auto h-[80%] top-20 p-5">
              <div className="flex border-b-2 pb-1 w-full items-center gap-3 justify-between">
                <input
                  ref={inputValue}
                  type="text"
                  placeholder="value"
                  value={inputValue?.current?.value}
                  className=" w-full text-lg py-1 px-2  outline-none "
                  onChange={() =>
                    handleSearch(inputValue?.current?.value.trim())
                  }
                />
                <div className="flex items-center justify-end gap-4 sm:gap-6">
                  {searchDisplayItems.length > 0 && (
                    <p
                      className=" cursor-pointer text-gray-600 text-lg font-semibold"
                      onClick={() => handleSearch("")}
                    >
                      clear
                    </p>
                  )}
                  <p
                    className="text-3xl sm:text-4xl  cursor-pointer sm:font-semibold"
                    onClick={() => dispatch(setSearchOpen(false))}
                  >
                    &times;
                  </p>
                </div>
              </div>

              <div className="w-full space-y-3 mt-4 h-10/12 pt-4 overflow-y-auto">
                {searchDisplayItems.map(({ id, image, name, price }) => {
                  return (
                    <div key={id} className="flex w-full gap-6 cursor-pointer">
                      <div className="w-[20%]">
                        <img src={image} alt="image" className="" />
                      </div>

                      <div>
                        <h2>{name}</h2>
                        <p>{price}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="absolute inset-y-0 right-10 sm:right-12 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0 gap-2 sm:gap-6">
            <button
              type="button"
              className="relative rounded-full p-1 "
              onClick={() => dispatch(setSearchOpen(true))}
            >
              <IoSearch
                aria-hidden="true"
                className="size-6 cursor-pointer hover:text-orange-500"
              />
              {/* {(isSearchOpen || window.innerWidth >= 768) && <input
                ref={inputValue}
                type="text"
                className={`ml-2 px-3 md:px-3 lg:px-5 py-0.5 sm:py-1 lg:py-2 text-sm border focus:border-none rounded-full cursor-pointer focus:outline-2 focus:outline-indigo-500 transition-all duration-100 w-30 md:w-40 lg:w-60  placeholder:text-xs placeholder:lg:text-sm ${inputOpen ? "block" : "hidden md:block"}`}
                placeholder="Search..."
              
              />} */}

              {/* {inputOpen && <div className="z-100 fixed inset-0 bg-white w-screen h-screen bg-opacity-50 flex items-start justify-center border" >
                <div className="bg-white w-full sm:w-[500px] flex flex-col border p-4 rounded-lg shadow-lg">
                  <button className="absolute top-5 left-3 text-2xl text-gray-500 hover:text-black" onClick={()=> dispatch(setInputOpen(false))}>&times;</button>
                  <div className="flex items-center gap-2 border ml-4">
                    <input type="text" placeholder="Search..."  className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-indigo-500"/>
                    <button  className="px-4 py-2 bg-orange-500 text-white rounded-lg">Search</button>
                  </div>
                  <div className="mt-4 border">
                    <div className="mt-4">
                <p className="text-sm font-semibold text-gray-600 mb-2">Recent Searches</p>
                <ul className="space-y-1">
                  {recentInputSearch.map((item, idx) => (
                    <li
                      key={idx}
                      // onClick={() => setSearchTerm(item)}
                      className="flex items-center text-gray-700 cursor-pointer hover:bg-gray-100 px-2 py-1 rounded"
                   >
                    <FaClockRotateLeft/>
                      <p className="mx-3">{item}</p>
    
                    </li>
                  ))} 
                </ul>
              </div>
                  </div>
                </div>
              </div>} */}
            </button>

            <button
              type="button"
              className="relative rounded-full p-1 cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-orange-500"
              onClick={() => nevigate("/cart")}
            >
              {cartItem?.length > 0 && (
                <span className="absolute top-1/20 left-full p-1.5 bg-orange-600 -translate-x-1/2  -translate-y-1/2  rounded-full"></span>
              )}
              <img src={assets.basket_icon} alt="" className="w-5 h-5 " />
            </button>

            {isMember ? (
              <Menu as="div" className="relative ml-3">
                <MenuButton className="relative flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">
                  <span className="absolute -inset-1.5" />
                  <span className="sr-only">Open user menu</span>
                  <img
                    alt="image"
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    className="size-8 rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10"
                  />
                </MenuButton>

                <MenuItems
                  transition
                  className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg outline outline-black/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
                >
                  <MenuItem>
                    <a
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:outline-hidden"
                    >
                      Your profile
                    </a>
                  </MenuItem>
                  <MenuItem>
                    <a
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:outline-hidden"
                    >
                      Settings
                    </a>
                  </MenuItem>
                  <MenuItem>
                    <a
                      href="#"
                      className="block px-4 py-2 text-sm text-gray-700 data-focus:bg-gray-100 data-focus:outline-hidden"
                      onClick={() => dispatch(setIsMember(false))}
                    >
                      Sign out
                    </a>
                  </MenuItem>
                </MenuItems>
              </Menu>
            ) : (
              <button
                type="button"
                className="relative  rounded-full px-2 sm:px-2 md:px-4 py-1 lg:py-2 text-xs sm:text-xs md:text-sm outline cursor-pointer focus:outline-2 focus:outline-offset-2 focus:outline-orange-500"
                onClick={() => dispatch(setSignIn(true))}
              >
                Sign in
                {/* {isMember ? "Sign Up" : "Sign In"} */}
              </button>
            )}
          </div>
        </div>
      </div>

      <DisclosurePanel className="sm:hidden">
        <div className="px-2 pt-2 pb-3">
          {navigation.map((item) => (
            <Link to={item.to}>
              <DisclosureButton
                key={item.name}
                as="a"
                to={item.to}
                onClick={() => dispatch(handleActiveNav(item.name))}
                className={classNames(
                  activeNav === item.name
                    ? "bg-orange-600 text-white"
                    : "text-black hover:bg-orange-500 hover:text-white",
                  "block rounded-md px-3 py-2 text-sm font-medium my-1 tracking-wider"
                )}
              >
                {item.name}
              </DisclosureButton>
            </Link>
          ))}
        </div>
      </DisclosurePanel>
    </Disclosure>
  );
}
