import React from "react";
import styles from "./styles.module.css";
import Text from "@/components/atoms/Text";
import DropdownInput from "@/components/atoms/DropdownInput";
import Input from "@/components/atoms/Input";
import Button from "@/components/atoms/Button";
import { useCustomerRegisterMutation } from "@/apis/services/customers";
import { useForm } from "react-hook-form";
import { UserData } from "@/apis/types/customers";
type FormInfoProps = {
  id: string;
};

function FormInfo({ id }: FormInfoProps) {
  const [customerRegister] = useCustomerRegisterMutation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserData>({
    defaultValues: {
      title: "",
      first_name: "",
      last_name: "",
      email: "",
      mobile_code: "+44",
      mobile: "",
      country: 0,
      mobile_code_char: "GB",
      voucher_code: "",
    },
  });
  const onValid = async (data: UserData) => {
    // console.log(data);
    try {
      await customerRegister(data).unwrap();

      console.log("handle");
    } catch (err) {
      console.log(err);
    }
  };

  const onInvalid = (errors: any) => {
    console.log("❌ Errors:", errors);
  };

  return (
    <div className={styles.formContainer}>
      <div className={styles.close}>
        <button
          className={styles.X}
          popoverTarget={id}
          popoverTargetAction="hide"
        >
          X
        </button>
      </div>

      <div className={styles.heading}>
        <Text variant="bigshoulders35Semibold" color="goldRush2">
          Enter your info
        </Text>
      </div>

      <form className={styles.form} onSubmit={handleSubmit(onValid, onInvalid)}>
        <DropdownInput
          placeholder={"Title"}
          options={[
            { label: "Mr", value: "mr" },
            { label: "Ms", value: "ms" },
            { label: "Mrs", value: "mrs" },
          ]}
          prefixIcon="file"
        />
        <div className={styles.inputsContainer}>
          <Input
            type="text"
            placeholder="First Name"
            prefixIcon="file"
            register={register("first_name", {
              required: "First name is required",
            })}
            errorMsg={errors.first_name?.message}
          />
          <Input
            type="text"
            placeholder="Last Name"
            prefixIcon="file"
            register={register("last_name", {
              required: "Last name is required",
            })}
            errorMsg={errors.last_name?.message}
          />
        </div>
        <Input
          type="email"
          placeholder="Email"
          prefixIcon="sport"
          register={register("email", {
            required: "Email is required",
          })}
          errorMsg={errors.email?.message}
        />
        <div className={styles.inputsContainer}>
          <DropdownInput
            placeholder={"Title"}
            options={[
              { label: "GB +44", value: "GB +44" },
              { label: "GB +44", value: "GB +44" },
              { label: "GB +44", value: "GB +44" },
            ]}
            prefixIcon="file"
            containerStyle={styles.dropGB}
          />
          <Input
            type="text"
            placeholder="Phone Number"
            register={register("mobile", {
              required: "Phone is required",
            })}
            errorMsg={errors.mobile?.message}
            prefixIcon="sport"
          />
        </div>
        <div className={styles.inputsContainer}>
          <DropdownInput
            placeholder={"Title"}
            options={[
              { label: "GB +44", value: "GB +44" },
              { label: "GB +45", value: "GB +45" },
              { label: "GB +46", value: "GB +46" },
            ]}
            prefixIcon="file"
            containerStyle={styles.drop}
          />
          <DropdownInput
            placeholder={"Title"}
            options={[
              { label: "GB +44", value: "GB +44" },
              { label: "GB +45", value: "GB +45" },
              { label: "GB +46", value: "GB +46" },
            ]}
            prefixIcon="file"
            containerStyle={styles.drop}
          />
        </div>
        <Input
          type="text"
          placeholder="Voucher"
          register={register("voucher_code", {
            required: "Voucher is required",
          })}
          errorMsg={errors.voucher_code?.message}
        />
        <Button Text="Next" />
      </form>
    </div>
  );
}

export default FormInfo;
