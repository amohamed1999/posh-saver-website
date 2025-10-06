"use client";
import { useEffect, useState } from "react";
import editIcon from "/public/Images/editIcon.svg";
import styles from "./styles.module.scss";
import TextAtom from "../../components/atoms/TextAtom/TextAtom";
import ModalWrapper from "../../components/molecules/ModalWrapper";
import Image from "next/image";
import CustomCridetCard from "../../components/molecules/CustomCridetCard";
import {
  useGetCustomersQuery,
  useRenewCustomerCardMutation,
  useUpdateCustomerMutation,
} from "../../apis/services/customers";
import SpinnerAtom from "../../components/atoms/SpinnerAtom";
import dayjs from "dayjs";
import { useAppSelector } from "../../reducers/hooks";
import { Controller, useForm } from "react-hook-form";
import showToast from "../../utils/showToast";
import handleErrors from "../../utils/handleErrors";
import SelectionInputAtom from "../../components/atoms/SelectionInputAtom";
import { isValidPhoneNumber, parsePhoneNumber } from "react-phone-number-input";
import TextInputAtom from "../../components/atoms/TextInputAtom";
import { Customer } from "../../apis/types/customers";
import { useGetAllCountriesQuery } from "../../apis/services/countries";
import { AllCountriesItem } from "../../apis/types/countries";
import { optionType } from "../../components/atoms/SelectionInputAtom/types";

const Profile = () => {
  const Token = useAppSelector((state) => state.auth.token);

  const [isEditVisible, setIsEditVisible] = useState(false);
  const [editTarget, setEditTarget] = useState("");

  const onClose = () => {
    setIsEditVisible(false);
  };

  const {
    data: userData,
    isLoading,
    isFetching,
  } = useGetCustomersQuery({ page_size: 1 }, { skip: !Token });
  const { data: countries } = useGetAllCountriesQuery();

  const [updateCustomer, { isLoading: isUpdateCustomerLoading }] =
    useUpdateCustomerMutation();

  const [renewCard, { isLoading: isRenewCardLoading }] =
    useRenewCustomerCardMutation();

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

  if (isFetching || isLoading || !Token) {
    return (
      <div className={styles.spinnerContainer}>
        <SpinnerAtom size="Large" />
      </div>
    );
  }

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

      updateCustomer([String(userData?.results[0].id), customerData])
        .unwrap()
        .then(() => {
          showToast({
            toastType: "success",
            title: `Your data has been updated successfully!`,
            showCloseIcon: true,
          });
        })
        .catch(handleErrors);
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

  const handleRenewCard = () => {
    const cardId = userData?.results?.[0]?.cards?.[0]?.id;
    if (cardId)
      renewCard({
        card_id: String(cardId),
      })
        .unwrap()
        .then((res) => {
          if (res?.payment_link) window.location.href = res.payment_link;
        })
        .catch(handleErrors);
  };

  const accountData = [
    {
      label: "Name",
      value: `${userData?.results?.[0]?.title ?? ""} ${userData?.results?.[0]?.first_name ?? ""} ${userData?.results?.[0]?.last_name ?? ""}`,
      editeInputs: (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="w-100 d-flex flex-column gap-1">
            <Controller
              control={control}
              name="title"
              rules={{
                required: "Title is required",
              }}
              render={({ field }) => (
                <SelectionInputAtom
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
          <div className="w-100 d-flex gap-3">
            <div className="w-100 d-flex flex-column gap-1">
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
            <div className="w-100 d-flex flex-column gap-1">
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

          <button className={`${styles.renewBtn} mt-3`}>Submit</button>
        </form>
      ),
    },
    {
      label: "Mobile",
      value: userData?.results?.[0]?.mobile ?? "",
      editeInputs: (
        <form onSubmit={handleSubmit(onSubmit)}>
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
                  !Number.isNaN(Number(String(field.value).split(" ").join("")))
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

          <button className={`${styles.renewBtn} mt-3`}>Submit</button>
        </form>
      ),
    },
    {
      label: "E-mail",
      value: userData?.results?.[0]?.email ?? "",
      editeInputs: (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="w-100 ">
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
                  placeholder="Email"
                  onChange={field.onChange}
                  value={field.value}
                  status={errors?.email?.message ? "error" : "default"}
                  errorMsg={errors?.email?.message as string}
                />
              )}
            />
          </div>
          <button className={`${styles.renewBtn} mt-3`}>Submit</button>
        </form>
      ),
    },
    {
      label: "Country",
      value: userData?.results?.[0]?.country_name ?? "",
      editeInputs: (
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            control={control}
            name="country"
            rules={{
              required: "Country is required",
            }}
            render={({ field }) => (
              <SelectionInputAtom
                showSearch
                onFilter={(search, item) =>
                  (item?.label.toLowerCase() ?? "").includes(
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

          <button className={`${styles.renewBtn} mt-3`}>Submit</button>
        </form>
      ),
    },
    {
      label: "Residence",
      value: userData?.results?.[0]?.residential_country_name ?? "",
      editeInputs: (
        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            control={control}
            name="residential_country"
            rules={{
              required: "Residence is required",
            }}
            render={({ field }) => (
              <SelectionInputAtom
                showSearch
                onFilter={(search, item) =>
                  (item?.label.toLowerCase() ?? "").includes(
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

          <button className={`${styles.renewBtn} mt-3`}>Submit</button>
        </form>
      ),
    },
  ];

  return (
    <div className={styles.spaceInline}>
      <div className={styles.cardContainer}>
        <CustomCridetCard
          letterType={
            userData?.results?.[0]?.cards[0]?.membership?.letters_type
          }
          bgColor={userData?.results?.[0]?.cards[0]?.membership?.template_color}
          bgImage={userData?.results?.[0]?.cards[0]?.membership?.template_image}
          textColor1={
            userData?.results?.[0]?.cards[0]?.membership?.template_text_color_1
          }
          textColor2={
            userData?.results?.[0]?.cards[0]?.membership?.template_text_color_2
          }
          shadowColor={
            userData?.results?.[0]?.cards[0]?.membership?.template_shadow_color
          }
          shadowWidth={Number(
            userData?.results?.[0]?.cards[0]?.membership?.template_shadow_width
          )}
          cardHolder={`${userData?.results?.[0]?.first_name} ${userData?.results?.[0]?.last_name}`}
          expiaryDate={dayjs(
            userData?.results?.[0]?.cards[0]?.expiry_date
          ).format("MM/YY")}
          firstFourNums={userData?.results?.[0]?.cards[0]?.card_number.slice(
            0,
            4
          )}
          secondFourNums={userData?.results?.[0]?.cards[0]?.card_number.slice(
            4,
            -8
          )}
          thirdFourNums={userData?.results?.[0]?.cards[0]?.card_number.slice(
            -8,
            -4
          )}
          fourthFourNums={userData?.results?.[0]?.cards[0]?.card_number.slice(
            -4
          )}
        />
        {userData?.results?.[0]?.cards[0]?.expiry_date &&
          dayjs().isAfter(
            dayjs(userData?.results?.[0]?.cards[0]?.expiry_date)
          ) && (
            <button
              className={`${styles.renewBtn} Paragraph16`}
              onClick={handleRenewCard}
              disabled={isRenewCardLoading}
            >
              Renew
            </button>
          )}
      </div>
      <div className={styles.infoContainer}>
        {accountData.map((data, idx) => (
          <div key={idx}>
            <div className={styles.rowContainer}>
              <div className={styles.dataContainer}>
                <TextAtom
                  color="DarkText"
                  fontSize="Paragraph16"
                  style={styles.first}
                >
                  {data.label}
                </TextAtom>
                <TextAtom color="DarkText" fontSize="Paragraph16">
                  {data.value}
                </TextAtom>
              </div>
              <div
                className={styles.editIconContainer}
                onClick={() => {
                  setIsEditVisible(true);
                  setEditTarget(data.label);
                }}
              >
                <Image
                  src={editIcon}
                  alt="edit icon"
                  width={24}
                  height={24}
                  className={styles.editIcon}
                />
              </div>
            </div>
            {idx !== accountData.length - 1 && <div className={styles.line} />}
          </div>
        ))}
      </div>

      {isEditVisible && (
        <ModalWrapper
          setIsVisible={setIsEditVisible}
          isVisible={isEditVisible}
          onClose={onClose}
        >
          {isUpdateCustomerLoading ? (
            <SpinnerAtom size="Medium" />
          ) : (
            <>
              {
                accountData.find((item) => item.label === editTarget)
                  ?.editeInputs
              }
            </>
          )}
        </ModalWrapper>
      )}
    </div>
  );
};

export default Profile;
