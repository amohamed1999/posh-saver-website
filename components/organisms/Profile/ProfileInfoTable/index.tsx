"use client";
import { Customer } from "@/actions/Customers/types";
import styles from "./styles.module.css";
import { Controller, useForm } from "react-hook-form";
import { PaginatedResponse } from "@/actions/general";
import { isValidPhoneNumber, parsePhoneNumber } from "react-phone-number-input";
import showToast from "@/utils/showToast";
import { useEffect, useState } from "react";
import Text from "@/components/atoms/Text";
import Icon from "@/components/atoms/Icon";
import { updateCustomer } from "@/actions/Customers";
import TextInputAtom from "@/components/atoms/TextInputAtom";
import { AllCountriesItem } from "@/actions/Countries/types";
import { optionType } from "@/components/atoms/DropdownInput/types";
import DropdownInput from "@/components/atoms/DropdownInput";
import ModalContainer from "@/components/atoms/ModalContainer";
import { useRouter } from "next/navigation";

export default function ProfileInfoTable({
  userData,
  countries,
}: {
  userData: PaginatedResponse<Customer>;
  countries: AllCountriesItem[];
}) {
  const [isEditVisible, setIsEditVisible] = useState(false);
  const [editTarget, setEditTarget] = useState("");

  const router = useRouter();

  const {
    control,
    setValue,
    formState: { errors },
    handleSubmit,
  } = useForm();

  useEffect(() => {
    setValue("first_name", userData?.results?.[0]?.first_name);
    setValue("last_name", userData?.results?.[0]?.last_name);
    setValue("title", userData?.results?.[0]?.title);
    setValue("email", userData?.results?.[0]?.email);
    setValue("country", userData?.results?.[0]?.country);
    setValue("country_name", userData?.results?.[0]?.country_name);
    setValue(
      "residential_country",
      userData?.results?.[0]?.residential_country
    );
    setValue(
      "residential_country_name",
      userData?.results?.[0]?.residential_country_name
    );
    setValue("mobile", userData?.results?.[0]?.mobile);
  }, [userData]);

  const onSubmit = (data: any) => {
    if (userData?.results[0].id) {
      const customerData: Partial<
        Omit<Customer, "created_on" | "modified_on" | "id" | "notes" | "status">
      > = {
        ...data,
        mobile_code: parsePhoneNumber(data.mobile)
          ?.formatInternational()
          .split(" ")[0],
        mobile_code_char: parsePhoneNumber(data.mobile)?.country,
        mobile: parsePhoneNumber(data.mobile)
          ?.formatInternational()
          .split(" ")
          .slice(1)
          .join(""),
      };

      updateCustomer(String(userData?.results[0].id), customerData)
        .then(() => {
          showToast({
            toastType: "success",
            title: `Your data has been updated successfully!`,
            showCloseIcon: true,
          });
          router.refresh();
        })
        .catch();
    } else {
      showToast({
        toastType: "danger",
        title: `Something went wrong!`,
        showCloseIcon: true,
      });
    }

    setEditTarget("");
    setIsEditVisible(false);
  };

  const accountData = [
    {
      label: "Name",
      value: `${userData?.results?.[0]?.title ?? ""} ${userData?.results?.[0]?.first_name ?? ""} ${userData?.results?.[0]?.last_name ?? ""}`,
      editeInputs: (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.fieldColumn}>
            <Controller
              control={control}
              name="title"
              rules={{
                required: "Title is required",
              }}
              render={({ field }) => (
                <DropdownInput
                  label="Title"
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
          <div className={styles.rowGap3}>
            <div className={styles.fieldColumn}>
              <Controller
                control={control}
                name="first_name"
                rules={{
                  required: "First Name is required",
                }}
                render={({ field }) => (
                  <TextInputAtom
                    label="First Name"
                    placeholder="First Name"
                    onChange={field.onChange}
                    value={field.value}
                    status={errors?.first_name?.message ? "error" : "default"}
                    errorMsg={errors?.first_name?.message as string}
                  />
                )}
              />
            </div>
            <div className={styles.fieldColumn}>
              <Controller
                control={control}
                name="last_name"
                rules={{
                  required: "Last Name is required",
                }}
                render={({ field }) => (
                  <TextInputAtom
                    label="Last Name"
                    placeholder="Last Name"
                    onChange={field.onChange}
                    value={field.value}
                    status={errors?.last_name?.message ? "error" : "default"}
                    errorMsg={errors?.last_name?.message as string}
                  />
                )}
              />
            </div>
          </div>

          <button className={`${styles.renewBtn} ${styles.mt3}`}>Submit</button>
        </form>
      ),
    },
    {
      label: "Mobile",
      value: userData?.results?.[0]?.mobile ?? "",
      editeInputs: (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.fieldSingle}>
            <Controller
              control={control}
              name="mobile"
              rules={{
                validate: (value) =>
                  !isValidPhoneNumber(String(value).split(" ").join(""))
                    ? "Invalid phone number"
                    : true,
                required: "Phone Number is required",
              }}
              render={({ field }) => (
                <TextInputAtom
                  placeholder="Phone Number (must start with country code)"
                  onChange={field.onChange}
                  label="Mobile"
                  value={
                    !Number.isNaN(
                      Number(String(field.value).split(" ").join(""))
                    )
                      ? String(field.value).includes("+")
                        ? parsePhoneNumber(
                            String(field.value)
                          )?.formatInternational()
                        : parsePhoneNumber(
                            "+" + String(field.value)
                          )?.formatInternational()
                      : field.value
                  }
                  status={errors?.mobile?.message ? "error" : "default"}
                  errorMsg={errors?.mobile?.message as string}
                />
              )}
            />
          </div>

          <button className={`${styles.renewBtn} ${styles.mt3}`}>Submit</button>
        </form>
      ),
    },
    {
      label: "E-mail",
      value: userData?.results?.[0]?.email ?? "",
      editeInputs: (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.fieldSingle}>
            <Controller
              control={control}
              name="email"
              rules={{
                validate: (value) =>
                  /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/.test(
                    value
                  )
                    ? true
                    : "Invalid Email",
                required: "Email is required",
              }}
              render={({ field }) => (
                <TextInputAtom
                  placeholder="Email"
                  onChange={field.onChange}
                  value={field.value}
                  status={errors?.email?.message ? "error" : "default"}
                  errorMsg={errors?.email?.message as string}
                />
              )}
            />
          </div>
          <button className={`${styles.renewBtn} ${styles.mt3}`}>Submit</button>
        </form>
      ),
    },
    {
      label: "Country",
      value: userData?.results?.[0]?.country_name ?? "",
      editeInputs: (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.fieldSingle}>
            <Controller
              control={control}
              name="country"
              rules={{
                required: "Country is required",
              }}
              render={({ field }) => (
                <DropdownInput
                  showSearch
                  onFilter={(search, item) =>
                    (item?.label?.toLowerCase() ?? "").includes(
                      search.toLowerCase()
                    )
                  }
                  options={
                    countries?.map((item: AllCountriesItem) => ({
                      value: String(item.id),
                      label: item.name,
                    })) ?? []
                  }
                  placeholder="Country"
                  label="Country"
                  onChange={(e, value) => {
                    field.onChange(e);
                    setValue("country_name", (value as optionType).label);
                  }}
                  value={String(field.value)}
                  status={errors?.country?.message ? "error" : ""}
                  errorMsg={errors?.country?.message as string}
                />
              )}
            />
          </div>

          <button className={`${styles.renewBtn} ${styles.mt3}`}>Submit</button>
        </form>
      ),
    },
    {
      label: "Residence",
      value: userData?.results?.[0]?.residential_country_name ?? "",
      editeInputs: (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.fieldSingle}>
            <Controller
              control={control}
              name="residential_country"
              rules={{
                required: "Residence is required",
              }}
              render={({ field }) => (
                <DropdownInput
                  showSearch
                  onFilter={(search, item) =>
                    (item?.label?.toLowerCase() ?? "").includes(
                      search.toLowerCase()
                    )
                  }
                  options={
                    countries?.map((item: AllCountriesItem) => ({
                      value: String(item.id),
                      label: item.name,
                    })) ?? []
                  }
                  placeholder="Residence"
                  label="Residence"
                  onChange={(e, value) => {
                    field.onChange(e);
                    setValue(
                      "residential_country_name",
                      (value as optionType).label
                    );
                  }}
                  value={String(field.value)}
                  status={errors?.residence?.message ? "error" : ""}
                  errorMsg={errors?.residence?.message as string}
                />
              )}
            />
          </div>

          <button className={`${styles.renewBtn} ${styles.mt3}`}>Submit</button>
        </form>
      ),
    },
  ];

  return (
    <div className={styles.infoContainer}>
      {accountData.map((data, idx) => (
        <div key={idx}>
          <div className={styles.rowContainer}>
            <div className={styles.dataContainer}>
              <Text
                color="white"
                variant="poppins18Regular"
                className={styles.first}
              >
                {data.label}
              </Text>
              <Text color="white" variant="poppins18Regular">
                {data.value}
              </Text>
            </div>
            <button
              className={styles.editIconContainer}
              popoverTarget={"edit-profile-modal"}
              popoverTargetAction="show"
              onClick={() => {
                setIsEditVisible(true);
                setEditTarget(data.label);
              }}
            >
              <Icon name="editIcon" />
            </button>
          </div>
          {idx !== accountData.length - 1 && <div className={styles.line} />}
        </div>
      ))}
      {isEditVisible && (
        <ModalContainer id="edit-profile-modal">
          <div className={styles.parentInput}>
            {accountData.find((item) => item.label === editTarget)?.editeInputs}
          </div>
        </ModalContainer>
      )}
    </div>
  );
}
