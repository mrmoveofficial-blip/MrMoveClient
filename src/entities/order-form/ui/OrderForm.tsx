"use client";
import { useFormik } from "formik";
import { useTranslations } from "next-intl";
import { House, Calendar, CircleAlert, CircleCheck } from "lucide-react";
import success from "react-hot-toast"
import { validationSchema, IOrderForm } from "../types/types";

const shake = {
  x: [0, -10, 10, -8, 8, -4, 4, 0],
  transition: { duration: 0.4 },
};

export function OrderForm() {
  const t = useTranslations("orderForm");

  const movingOptions = {
    movingOption1: t("movingOption1"),
    movingOption2: t("movingOption2"),
    movingOption3: t("movingOption3"),
    movingOption4: t("movingOption4"),
  };

  const transportOptions = {
    transportOption1: "Up to 6 individual items",
    transportOption2: "Room apartment-1",
    transportOption3: "Room apartment-2",
    transportOption4: "Room apartment 3-4",
    transportOption5: "Room apartment +5",
    transportOption6: "Offices and businesses",
    transportOption7: "Storage with/without transportation",
    transportOption8: "Private house",
  };

  const elevatorOptions = {
    passengerOption1: "Passengers 4",
    passengerOption2: "Passengers 6",
    passengerOption3: "Passengers and more 8",
    passengerOption4: "Large cargo",
  };

  const formik = useFormik({
    initialValues: {
      fullName: "",
      movingTime: "Choose",
      movingDate: "",
      email: "",
      phoneNumber: "",
      transportType: "Choose",
      newAddress: "",
      floorTo: 1,
      craneTo: "No",
      elevatorTo: "No",
      floorFrom: 1,
      currentAddress: "",
      craneFrom: "No",
      elevatorFrom: "No",
    },
    onSubmit: (values, { resetForm, setSubmitting }) => {
      console.log("Form submitted:", values);
      setTimeout(() => {
        success(<p className="flex gap-1 text-brand-blue items-center"><CircleCheck/> Order has been successfully submitted!</p>);

        resetForm();
        setSubmitting(false);
      }, 800);
    },
    validationSchema,
  });

  const field = (name: keyof IOrderForm) => ({
    id: name,
    className:
      "bg-brand-white text-right rounded-lego outline-none shadow-lego-sm px-2 focus:border-2",
    onChange: formik.handleChange,
    value: formik.values[name],
  });

  return (
    <div className="p-4 sm:px-6 lg:px-8 flex justify-center items-center flex-col gap-4 font-body min-h-[80vh]">
      <h1 className="font-brand text-3xl text-center">{t("headline")}</h1>
      <form
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        onSubmit={formik.handleSubmit}
      >
        <div className="flex flex-col bg-brand-gray w-full p-4 shadow-lego rounded-lego text-right">
          <p className="font-body text-xl flex justify-end gap-2">
            {t("movingTime")} <Calendar />
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 grid-rows-3 gap-2">
            <div className="flex flex-col">
              <label className="text-xs">{t("movingTime")}</label>
              <select {...field("movingTime")}>
                <option>{t("selectChoose")}</option>
                {Object.values(movingOptions).map((option) => {
                  return <option key={option}>{option}</option>;
                })}
              </select>
              <div className="text-brand-red flex mt-1 text-right">
                {formik.errors.movingTime ? (
                  <p className="flex gap-1">
                    <CircleAlert alignmentBaseline={"central"} size={20} />{" "}
                    {formik.errors.movingTime}
                  </p>
                ) : undefined}
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-xs">{t("movingDate")}</label>
              <input type="date" {...field("movingDate")} />
              <div className="text-brand-red flex mt-1 text-right">
                {formik.errors.movingDate ? (
                  <p className="flex gap-1">
                    <CircleAlert alignmentBaseline={"central"} size={20} />{" "}
                    {formik.errors.movingDate}
                  </p>
                ) : undefined}
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-xs">{t("phoneNumber")}</label>
              <input
                {...field("phoneNumber")}
                placeholder={t("phoneNumber")}
                type="text"
              />
              <div className="text-brand-red flex mt-1 text-right">
                {formik.errors.phoneNumber ? (
                  <p className="flex gap-1">
                    <CircleAlert alignmentBaseline={"central"} size={20} />{" "}
                    {formik.errors.phoneNumber}
                  </p>
                ) : undefined}
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-xs">{t("fullName")}</label>
              <input
                {...field("fullName")}
                placeholder={t("fullName")}
                type="text"
              />
              <div className="text-brand-red flex mt-1 text-right">
                {formik.errors.fullName ? (
                  <p className="flex gap-1">
                    <CircleAlert alignmentBaseline={"central"} size={20} />{" "}
                    {formik.errors.fullName}
                  </p>
                ) : undefined}
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-xs">{t("transportType")}</label>
              <select {...field("transportType")}>
                <option>{t("selectChoose")}</option>
                {Object.values(transportOptions).map((option) => {
                  return <option key={option}>{option}</option>;
                })}
              </select>
              <div className="text-brand-red flex mt-1 text-right">
                {formik.errors.transportType ? (
                  <p className="flex gap-1">
                    <CircleAlert alignmentBaseline={"central"} size={20} />{" "}
                    {formik.errors.transportType}
                  </p>
                ) : undefined}
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-xs">{t("email")}</label>
              <input
                {...field("email")}
                placeholder={t("email")}
                type="email"
              />
              <div className="text-brand-red flex mt-1 text-right">
                {formik.errors.email ? (
                  <p className="flex gap-1">
                    <CircleAlert alignmentBaseline={"central"} size={20} />{" "}
                    {formik.errors.email}
                  </p>
                ) : undefined}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col bg-brand-gray w-full p-4 shadow-lego rounded-lego text-right">
          <p className="font-body text-xl flex justify-end gap-2">
            {t("movingTo")} <House />
          </p>
          <div className="grid grid-cols-2 grid-rows-3 gap-2">
            <div className="flex flex-col">
              <label className="text-xs">{t("elevator")}</label>
              <select {...field("elevatorTo")}>
                <option>{t("no")}</option>
                {Object.values(elevatorOptions).map((option) => {
                  return <option key={option}>{option}</option>;
                })}
              </select>
              <div className="text-brand-red flex mt-1 text-right">
                {formik.errors.elevatorTo ? (
                  <p className="flex gap-1">
                    <CircleAlert alignmentBaseline={"central"} size={20} />{" "}
                    {formik.errors.elevatorTo}
                  </p>
                ) : undefined}
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-xs">{t("crane")}</label>
              <select {...field("craneTo")}>
                <option>{t("no")}</option>
                <option>{t("yes")}</option>
              </select>
              <div className="text-brand-red flex mt-1 text-right">
                {formik.errors.craneTo ? (
                  <p className="flex gap-1">
                    <CircleAlert alignmentBaseline={"central"} size={20} />{" "}
                    {formik.errors.craneTo}
                  </p>
                ) : undefined}
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-xs">{t("floor")}</label>
              <input {...field("floorTo")} min={0} type="number" />
              <div className="text-brand-red flex mt-1 text-right">
                {formik.errors.floorTo ? (
                  <p className="flex gap-1">
                    <CircleAlert alignmentBaseline={"central"} size={20} />{" "}
                    {formik.errors.floorTo}
                  </p>
                ) : undefined}
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-xs">{t("newAddress")}</label>
              <input
                {...field("newAddress")}
                placeholder={t("newAddress")}
                type="text"
              />
              <div className="text-brand-red flex mt-1 text-right">
                {formik.errors.newAddress ? (
                  <p className="flex gap-1">
                    <CircleAlert alignmentBaseline={"central"} size={20} />{" "}
                    {formik.errors.newAddress}
                  </p>
                ) : undefined}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col bg-brand-gray w-full p-4 shadow-lego rounded-lego text-right">
          <p className="font-body text-xl flex justify-end gap-2">
            {t("movingFrom")} <House />
          </p>
          <div className="grid grid-cols-2 grid-rows-3 gap-2">
            <div className="flex flex-col">
              <label className="text-xs">{t("elevator")}</label>
              <select {...field("elevatorFrom")}>
                <option>{t("no")}</option>
                {Object.values(elevatorOptions).map((option) => {
                  return <option key={option}>{option}</option>;
                })}
              </select>
              <div className="text-brand-red flex mt-1 text-right">
                {formik.errors.elevatorFrom ? (
                  <p className="flex gap-1">
                    <CircleAlert alignmentBaseline={"central"} size={20} />{" "}
                    {formik.errors.elevatorFrom}
                  </p>
                ) : undefined}
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-xs">{t("crane")}</label>
              <select {...field("craneFrom")}>
                <option>{t("no")}</option>
                <option>{t("yes")}</option>
              </select>
              <div className="text-brand-red flex mt-1 text-right">
                {formik.errors.craneFrom ? (
                  <p className="flex gap-1">
                    <CircleAlert alignmentBaseline={"central"} size={20} />{" "}
                    {formik.errors.craneFrom}
                  </p>
                ) : undefined}
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-xs">{t("floor")}</label>
              <input
                {...field("floorFrom")}
                placeholder={t("email")}
                min={0}
                type="number"
              />
              <div className="text-brand-red flex mt-1 text-right">
                {formik.errors.floorFrom ? (
                  <p className="flex gap-1">
                    <CircleAlert alignmentBaseline={"central"} size={20} />{" "}
                    {formik.errors.floorFrom}
                  </p>
                ) : undefined}
              </div>
            </div>
            <div className="flex flex-col">
              <label className="text-xs">{t("currentAddress")}</label>
              <input
                {...field("currentAddress")}
                placeholder={t("currentAddress")}
                type="text"
              />
              <div className="text-brand-red flex mt-1 text-right">
                {formik.errors.currentAddress ? (
                  <p className="flex gap-1">
                    <CircleAlert alignmentBaseline={"central"} size={20} />{" "}
                    {formik.errors.currentAddress}
                  </p>
                ) : undefined}
              </div>
            </div>
          </div>
        </div>
        {/* <p>{JSON.stringify(formik.errors)}</p> */}
        <div className="flex justify-center col-span-full">
          <button className="bg-brand-blue text-brand-white w-100 h-10 font-brand font-bold uppercase border-2 border-brand-black rounded-lego [box-shadow:var(--shadow-lego)] hover:[box-shadow:var(--shadow-lego-hover)] hover:-translate-y-0.5 active:[box-shadow:var(--shadow-lego-sm)] active:translate-y-0.5 transition-all cursor-pointer">
            {t("orderNow")}
          </button>
        </div>
      </form>
    </div>
  );
}
