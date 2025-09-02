import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { IoStorefront } from "react-icons/io5";
import { contactUsData } from "../data/data";

const {image, heading, description, contactUsItems} = contactUsData;
const ContactUs = () => {
  // let contactUsItems = [
  //   {
  //     image: <FaPhoneAlt size={25} />,
  //     name: "Phone",
  //     info: "455-6786-234",
  //   },
  //   {
  //     image: <IoLogoWhatsapp size={35} />,
  //     name: "Whatsapp",
  //     info: "0123-4567-891",
  //   },
  //   {
  //     image: <MdEmail size={35} />,
  //     name: "Email",
  //     info: "support@freshbites.com",
  //   },
  //   {
  //     image: <IoStorefront size={35} />,
  //     name: "Our Shop",
  //     info: "2442 Qsk Ridge Omaha, QA 45065",
  //   },
  // ];

  return (
    <div className="mt-24">
      <div
        className="flex flex-col justify-center items-center w-full h-80 mb-10 rounded-xl bg-cover"
        style={{ backgroundImage: `url(${image})` }}
      >
        <div className="mx-2 sm:mx-6 md:w-1/2 text-white text-center">
          <h1 className="text-2xl sm:text-5xl my-2 md:my-5 leading-tight font-semibold">
            {heading}
          </h1>
          <p className="text-sm sm:text-base mb-5 font-semibold">
            {description}
          </p>
        </div>
      </div>
      <div className="sm:flex lg:px-5">
        <div className="sm:w-1/2">
          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            {contactUsItems.map(({image, size, name, info }) => {
              const Icon = image;
              return (
                <div className="flex flex-col items-center justify-center rounded-md bg-amber-200  w-full h-40 gap-y-1">
                  <Icon size={size}/>
                  <p className="text-sm font-semibold text-center">{name}</p>
                  <p className="text-xs text-center">{info}</p>
                </div>
              );
            })}
          </div>
         
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30165.48884232486!2d75.84754154821384!3d22.726441563465105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcad1b410ddb%3A0x96ec4da356240f4!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1755244608221!5m2!1sen!2sin"
              className="w-full h-70 mt-5 rounded-md"
              style={{border : 0}}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        

        <div className="sm:w-1/2 sm:px-10 mt-10 sm:mt-0">
          <form className="border-gray-900/10">
            <h2 className="text-3xl font-semibold text-gray-900">
              Get In Touch
            </h2>
            <p className="mt-1 text-sm/6 text-gray-600">
             We’d love to hear from you. Whether you have a question, feedback, or a delicious idea to share, the FreshBites team is here to help.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2 ">
              <div className="sm:col-span-4">
                <label
                  htmlFor="name"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Name
                </label>
                <div className="mt-2">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="given-name"
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                  />
                </div>
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor="email"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Email
                </label>
                <div className="mt-2">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                  />
                </div>
              </div>
              <div className="sm:col-span-4">
                <label
                  htmlFor="subject"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  Subject
                </label>
                <div className="mt-2">
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    autoComplete="family-name"
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                  />
                </div>
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor="about"
                  className="block text-sm/6 font-medium text-gray-900"
                >
                  About
                </label>
                <div className="mt-2">
                  <textarea
                    id="about"
                    name="about"
                    rows={4}
                    className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                    defaultValue={""}
                  />
                </div>
              </div>
              <button className="sm:col-span-4 bg-orange-500 text-white font-semibold text-sm py-3 rounded-full my-6">
                Send Now
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
