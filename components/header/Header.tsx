import { Disclosure, Menu, Transition } from "@headlessui/react";
import React, { Fragment, useState } from "react";
import { Bars3Icon, BellIcon, XMarkIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react"
import { useRouter } from "next/router";

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

const Header = () => {
  const [navigation, setNavigation] = useState([
    { name: "Quote", href: "/quote", current: false },
    // { name: "GenCV", href: "/gencv", current: false },
    { name: "Daily Report", href: "/reports", current: false },
    { name: "Customers", href: "/customers", current: false },
    { name: "Miss Messages", href: "/messages", current: false },
    { name: "Check Client", href: "/reports/detailReports?pid=1013", current: false },
    { name: "Information", href: "/information", current: false },

  ]);
  const { data: session } = useSession()
  const router = useRouter()

  const handleItemClick = (index: number) => {
    const updatedNavigation = navigation.map((item, i) => {
      if (i === index) {
        return { ...item, current: true };
      } else {
        return { ...item, current: false };
      }
    });
    setNavigation(updatedNavigation);
  };
  return (
    <div className="sm:w-full">
      <Disclosure as="nav" className="bg-gray-800  ">
        {({ open }) => (
          <>
            <div className="mx-auto max-w-full px-2 sm:px-6 ">
              <div className="relative flex  h-14 items-center justify-between">
                <div className="absolute inset-y-0 left-0 flex items-center lg:hidden">
                  {/* Mobile menu button*/}
                  <Disclosure.Button className="inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
                    <span className="sr-only">Open main menu</span>
                    {open ? (
                      <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                    ) : (
                      <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                    )}
                  </Disclosure.Button>
                </div>
                <div className="flex flex-1 items-center justify-center lg:items-stretch lg:justify-start ">
                  <div className="flex flex-shrink-0 items-center">
                    <Link href='/'>
                      <Image
                        width={128}
                        height={32}
                        className="block h-8 w-auto lg:hidden "
                        src="https://www.sapotacorp.vn/assets/img/sapota/logocty1-1.png"
                        alt="Your Company"
                      />
                      <Image
                        width={500}
                        height={32}
                        className="hidden h-8 w-auto lg:block"
                        src="https://www.sapotacorp.vn/assets/img/sapota/logocty1-1.png"
                        alt="Your Company"
                      /> 
                    </Link>
                  </div>
                  <div className="hidden sm:ml-6 lg:block ">
                    <div className="flex space-x-4 ">
                      {navigation.map((item, index) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className={classNames(
                            item.current
                              ? "bg-gray-900 text-white"
                              : "text-gray-300 hover:bg-gray-700 hover:text-white",
                            "rounded-md px-3 py-2 text-sm font-medium"
                          )}
                          aria-current={item.current ? "page" : undefined}
                          onClick={() => handleItemClick(index)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
                  <button
                    type="button"
                    className="rounded-full bg-gray-800 p-1 text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800"
                  >
                    <span className="sr-only">View notifications</span>
                    <BellIcon className="h-6 w-6" aria-hidden="true" />
                  </button>

                  {/* Profile dropdown */}
                  <Menu as="div" className="relative ml-3">
                    <div>
                      <Menu.Button className="flex rounded-full bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800">
                        <span className="sr-only">Open user menu</span>
                        <Image
                          width={32}
                          height={32}
                          className="h-8 w-8 rounded-full"
                          src="data:image/png;base64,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"
                          alt="Your Company"
                        />
                      </Menu.Button>
                    </div>
                    <Transition
                      as={Fragment}
                      enter="transition ease-out duration-100"
                      enterFrom="transform opacity-0 scale-95"
                      enterTo="transform opacity-100 scale-100"
                      leave="transition ease-in duration-75"
                      leaveFrom="transform opacity-100 scale-100"
                      leaveTo="transform opacity-0 scale-95"
                    >
                      <Menu.Items className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                        <Menu.Item>
                          {({ active }) => (
                            <a
                              href="#"
                              className={classNames(
                                active ? "bg-gray-100" : "",
                                "block px-4 py-2 text-sm text-gray-700"
                              )}
                            >
                              Your Profile
                            </a>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                            <a
                              href="#"
                              className={classNames(
                                active ? "bg-gray-100" : "",
                                "block px-4 py-2 text-sm text-gray-700"
                              )}
                            >
                              Settings
                            </a>
                          )}
                        </Menu.Item>
                        <Menu.Item>
                          {({ active }) => (
                
                            <button
                              className={classNames(
                                active ? "bg-gray-100" : "",
                                "w-full px-4 py-2 text-sm text-gray-700"
                              )}
                              onClick={(e) => {
                                signOut({ callbackUrl: '/login' })
                              }}
                            >
                              <span className="flex">Sign out</span>
                            </button> 
                          )}
                        </Menu.Item>
                      </Menu.Items>
                    </Transition>
                  </Menu>
                </div>
              </div>
            </div>

            <Disclosure.Panel className="lg:hidden">
              <div className="space-y-1 px-2 pt-2 pb-3">
                {navigation.map((item) => (
                  <Disclosure.Button
                    key={item.name}
                    as="a"
                    href={item.href}
                    className={classNames(
                      item.current
                        ? "bg-gray-900 text-white"
                        : "text-gray-300 hover:bg-gray-700 hover:text-white",
                      "block rounded-md px-3 py-2 text-base font-medium"
                    )}
                    aria-current={item.current ? "page" : undefined}
                  >
                    {item.name}
                  </Disclosure.Button>
                ))}
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
    </div>
  );
};

export default Header;
