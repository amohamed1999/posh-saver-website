"use client";
import { useState } from "react";
import Text from "@/components/atoms/Text";
import styles from "./style.module.css";
import { Controller, useForm, useWatch } from "react-hook-form";
// import { JoinNowModalProps } from "./types";
import TextInputAtom from "@/components/atoms/TextInputAtom";
import DropdownInput from "../DropdownInput";
// import JOIN_NOW_ICON from "/public/Images/join-now-icon.svg";
// import EMAIL_ICON from "/public/Images/email-icon.svg";
// import COUNTRY_ICON from "/public/Images/country-icon.svg";
// import LOCATION_ICON from "/public/Images/location-icon.svg";
import ModalContainer from "../ModalContainer";
import {
  getCountries,
  getCountryCallingCode,
  isValidPhoneNumber,
} from "react-phone-number-input";
// import { useGetAllCountriesQuery } from "../../../apis/services/countries";
// import { AllCountriesItem } from "../../../apis/types/countries";
// import handleErrors from "../../../utils/handleErrors";
// import { useCustomerRegisterMutation } from "../../../apis/services/customers";
// import { useAppSelector } from "../../../reducers/hooks";
// import showToast from "../../../utils/showToast";
// import { useRouter } from "next/navigation";

const StepTwo = () => {
  // const router = useRouter();
  // const { data: countries } = useGetAllCountriesQuery()
  const {
    control,
    formState: { errors },
    setValue,
    // handleSubmit,
  } = useForm({
    defaultValues: {
      title: undefined,
      firstName: "",
      lastName: "",
      email: "",
      mobile_code: "+44",
      phoneNumber: undefined,
      country: undefined,
      residence: undefined,
      mobile_code_char: "GB",
      voucher_code: "",
    },
  });
  // const currency = useAppSelector((state) => state.app.currency)
  // const membershipId = useAppSelector((state) => state.app.membershipId)
  const countriesNamesShort = getCountries();
  const countryShortNameWatcher = useWatch({
    control,
    name: "mobile_code",
  });

  // const [customerRegister] = useCustomerRegisterMutation()
  const onSubmit = (data: any) => {
    console.error(data);
    // customerRegister({
    //   first_name: data.firstName,
    //   title: data.title,
    //   last_name: data.lastName,
    //   email: data.email,
    //   mobile: data.mobile_code + data.phoneNumber,
    //   mobile_code: data.mobile_code,
    //   mobile_code_char: data.mobile_code_char,
    //   country: data.country,
    //   residential_country: data.residence,
    //   currency: currency,
    //   membership_id: String(membershipId),
    //   voucher_code: data.voucher_code || null,
    // })
    //   .unwrap()
    //   .then((user) => {
    //     if (user?.payment_link) {
    //       window.location.href = user?.payment_link;
    //     } else {
    //       router.replace("/");
    //     }
    //     showToast({
    //       toastType: "success",
    //       title: "You have successfully registered, Please Login!",
    //       showCloseIcon: true,
    //     });
    //   })
    //   .catch(handleErrors);
  };

  return (
    <form className={styles.joinModel} action={onSubmit}>
      <div className={styles.headerTitle}>
        <Text
          variant="roboto23Semibold"
          color="goldRush2"
          className={styles.hearderTitleText}
        >
          Enter your info
        </Text>
      </div>

      <div className={styles.container}>
        {/* Title */}
        <div className={styles.inputs}>
          <Controller
            control={control}
            name="title"
            rules={{
              required: "Title is required",
            }}
            render={({ field }) => (
              <DropdownInput
                // prefixIcon={JOIN_NOW_ICON}
                options={[
                  { label: "Mr", value: "Mr" },
                  { label: "Mrs", value: "Mrs" },
                  { label: "Ms", value: "Ms" },
                ]}
                placeholder="Title"
                onChange={field.onChange}
                value={field.value}
                status={errors?.title?.message ? "error" : ""}
                errorMsg={errors?.title?.message as string}
              />
            )}
          />
        </div>
        {/* first name & last name */}
        <div className={styles.containerInputs}>
          <div className={styles.inputs}>
            <Controller
              control={control}
              name="firstName"
              rules={{
                required: "First Name is required",
              }}
              render={({ field }) => (
                <TextInputAtom
                  // prefixIcon={JOIN_NOW_ICON}
                  placeholder="First Name"
                  onChange={field.onChange}
                  value={field.value}
                  status={errors?.firstName?.message ? "error" : "default"}
                  errorMsg={errors?.firstName?.message as string}
                />
              )}
            />
          </div>
          <div className={styles.inputs}>
            <Controller
              control={control}
              name="lastName"
              rules={{
                required: "Last Name is required",
              }}
              render={({ field }) => (
                <TextInputAtom
                  // prefixIcon={JOIN_NOW_ICON}
                  placeholder="Last Name"
                  onChange={field.onChange}
                  value={field.value}
                  status={errors?.lastName?.message ? "error" : "default"}
                  errorMsg={errors?.lastName?.message as string}
                />
              )}
            />
          </div>
        </div>
        {/* email */}
        <div className={styles.inputs}>
          <Controller
            control={control}
            name="email"
            rules={{
              validate: (value) =>
                // eslint-disable-next-line no-control-regex
                /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/.test(
                  value
                )
                  ? true
                  : "Invalid Email",
              required: "Email is required",
            }}
            render={({ field }) => (
              <TextInputAtom
                // prefixIcon={EMAIL_ICON}
                placeholder="Email"
                onChange={field.onChange}
                value={field.value}
                status={errors?.email?.message ? "error" : "default"}
                errorMsg={errors?.email?.message as string}
              />
            )}
          />
        </div>
        {/* phone */}
        <div className={styles.inputs}>
          <Controller
            control={control}
            name="phoneNumber"
            rules={{
              validate: (value) => {
                return !isValidPhoneNumber(
                  countryShortNameWatcher + String(value)
                )
                  ? "Invalid phone number"
                  : true;
              },
              required: "Phone Number is required",
            }}
            render={({ field }) => (
              <div className={styles.mobileCode}>
                <Controller
                  control={control}
                  name="mobile_code_char"
                  render={({ field: countryShortName }) => (
                    <DropdownInput
                      value={countryShortName.value}
                      onChange={(e) => {
                        countryShortName.onChange(e);
                        setValue(
                          "mobile_code",
                          // @ts-expect-error - getCountryCallingCode is not typed
                          `+${getCountryCallingCode(e)}`
                        );
                      }}
                      size="small"
                      containerStyle={styles.textAndSelectDropdown}
                      options={countriesNamesShort.map((item) => ({
                        value: item,
                        label: `${item} +${getCountryCallingCode(item)}`,
                      }))}
                      defaultValue="GB"
                      showSearch
                      onFilter={(search, item) =>
                        (item?.label?.toLowerCase() ?? "").includes(
                          search.toLowerCase()
                        )
                      }
                    />
                  )}
                />

                <div className={styles.number}>
                  <TextInputAtom
                    type="number"
                    value={field.value}
                    onChange={(e) => {
                      field.onChange(e);
                    }}
                    placeholder="Phone Number "
                    status={errors?.phoneNumber?.message ? "error" : "default"}
                    errorMsg={errors?.phoneNumber?.message}
                  />
                </div>
              </div>
            )}
          />
        </div>
        {/* Country ans Residence */}
        <div className={styles.countryAndResdintialContainer}>
          <div className={styles.inputs}>
            <Controller
              control={control}
              name="country"
              rules={{
                required: "Country is required",
              }}
              render={({ field }) => (
                <DropdownInput
                  // prefixIcon={COUNTRY_ICON}
                  showSearch
                  onFilter={(search, item) =>
                    (item?.label?.toLowerCase() ?? "").includes(
                      search.toLowerCase()
                    )
                  }
                  options={
                    // countries?.map((item: AllCountriesItem) => ({
                    //   value: String(item.id),
                    //   label: item.name,
                    // })) ??
                    []
                  }
                  placeholder="Country"
                  onChange={field.onChange}
                  value={field.value}
                  status={errors?.country?.message ? "error" : ""}
                  errorMsg={errors?.country?.message as string}
                />
              )}
            />
          </div>
          <div className={styles.inputs}>
            <Controller
              control={control}
              name="residence"
              rules={{
                required: "Residence is required",
              }}
              render={({ field }) => (
                <DropdownInput
                  // prefixIcon={LOCATION_ICON}
                  showSearch
                  onFilter={(search, item) =>
                    (item?.label?.toLowerCase() ?? "").includes(
                      search.toLowerCase()
                    )
                  }
                  options={
                    // countries?.map((item: AllCountriesItem) => ({
                    //   value: String(item.id),
                    //   label: item.name,
                    // })) ??
                    []
                  }
                  placeholder="Residence"
                  onChange={field.onChange}
                  value={field.value}
                  status={errors?.residence?.message ? "error" : ""}
                  errorMsg={errors?.residence?.message as string}
                />
              )}
            />
          </div>
        </div>

        <div className={styles.inputs}>
          <Controller
            control={control}
            name="voucher_code"
            render={({ field }) => (
              <TextInputAtom
                placeholder="Voucher"
                onChange={field.onChange}
                value={field.value}
                status={errors?.voucher_code?.message ? "error" : "default"}
                errorMsg={errors?.voucher_code?.message as string}
              />
            )}
          />
        </div>
      </div>

      <button className={styles.submitBtn} type="submit">
        <Text variant="roboto20Medium" color="black2">
          Next
        </Text>
      </button>
    </form>
  );
};

export default function JoinNowModal() {
  const [currentStep, setCurrentStep] = useState(0);

  const STEPS = [<StepTwo key="stepTwo" />];

  return (
    <ModalContainer id="joinNow" onClose={() => setCurrentStep(0)}>
      {STEPS[currentStep]}
    </ModalContainer>
  );
}
