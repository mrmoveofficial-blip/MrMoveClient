import * as Yup from "yup";

export const validationSchema = Yup.object({
  // Time selections

  movingTime: Yup.string()
    .oneOf(
      ["06:00-09:00", "09:00-12:00", "12:00-15:00", "15:00-18:00"],
      "Please select a valid moving time",
    )
    .required("Moving time is required"),

  // Date
  movingDate: Yup.string()
    .required("Moving date is required")
    .test("future-date", "Date must be today or in the future", (value) => {
      if (!value) return false;
      return new Date(value) >= new Date(new Date().toDateString());
    }),

  // Contact info
  phoneNumber: Yup.string()
    .matches(/^\+?[0-9\s\-()]{7,15}$/, "Invalid phone number")
    .required("Phone number is required"),

  fullName: Yup.string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long")
    .required("Full name is required"),

  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),

  // Transport
  transportType: Yup.string()
    .oneOf(
      [
        "Up to 6 individual items",
        "Room apartment-1",
        "Room apartment-2",
        "Room apartment 3-4",
        "Room apartment +5",
        "Offices and businesses",
        "Storage with/without transportation",
        "Private house",
      ],
      "Please select a valid transport type",
    )
    .required("Transport type is required"),

  elevatorTo: Yup.string()
    .oneOf(
      [
        "No",
        "Passengers 4",
        "Passengers 6",
        "Passengers and more 8",
        "Large cargo",
      ],
      "Please select a passenger option",
    )
    .required("Passenger option is required"),

  elevatorFrom: Yup.string()
    .oneOf(
      [
        "No",
        "Passengers 4",
        "Passengers 6",
        "Passengers and more 8",
        "Large cargo",
      ],
      "Please select a passenger option",
    )
    .required("Passenger option is required"),
  // Addresses
  currentAddress: Yup.string()
    .min(5, "Current address is too short")
    .max(200, "Current address is too long")
    .required("Current address is required"),

  newAddress: Yup.string()
    .min(5, "New address is too short")
    .max(200, "New address is too long")
    .required("New address is required")
    .test(
      "different-address",
      "New address must differ from current address",
      function (value) {
        return value !== this.parent.currentAddress;
      },
    ),

  // Floor
  floorTo: Yup.number()
    .typeError("Floor must be a number")
    .min(0, "Floor must be 0 or higher")
    .max(150, "Floor seems too high")
    .required("Floor is required"),

  floorFrom: Yup.number()
    .typeError("Floor must be a number")
    .min(0, "Floor must be 0 or higher")
    .max(150, "Floor seems too high")
    .required("Floor is required"),

  // Yes/No fields
  craneTo: Yup.string()
    .oneOf(["Yes", "No"], "Please select yes or no")
    .required("Please indicate if a crane is needed"),

  craneFrom: Yup.string()
    .oneOf(["Yes", "No"], "Please select yes or no")
    .required("Please indicate if a crane is needed"),
});

export interface IOrderForm {
  movingTime: string;
  movingDate: string;
  phoneNumber: string;
  fullName: string;
  email: string;
  transportType: string;
  newAddress: string;
  elevatorTo: string;
  elevatorFrom: string;
  currentAddress: string;
  floorTo: number;
  floorFrom: number;
  craneTo: string;
  craneFrom: string;
}
