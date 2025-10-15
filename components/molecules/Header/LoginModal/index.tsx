"use client";
import { useEffect, useRef, useState } from "react";
import {
  Controller,
  FormProvider,
  useForm,
  useFormContext,
} from "react-hook-form";
import Text from "../../../atoms/Text";
import styles from "./styles.module.css";
import ModalContainer from "../../../atoms/ModalContainer";
import { customerLogin, sendOtpToCustomer } from "@/actions/Auth";
import showToast from "@/utils/showToast";
import Loader from "@/components/atoms/Loader";
import { useRouter } from "next/navigation";

// Form data type definition
interface FormData {
  emailOrPhone: string;
  input0: string;
  input1: string;
  input2: string;
  input3: string;
}

const StepOne = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <>
      <div className={styles.headerTitle}>
        <Text
          variant="roboto23Semibold"
          color="goldRush2"
          className={styles.hearderTitleText}
        >
          Log in
        </Text>
      </div>
      <Controller
        name="emailOrPhone"
        control={control}
        rules={{
          validate: (value: string) => {
            return /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/.test(
              value
            )
              ? true
              : "Invalid Email";
          },
        }}
        render={({
          field: { onChange, value },
        }: {
          field: { onChange: (value: string) => void; value: string };
        }) => (
          <div className={styles.inputContainer}>
            <input
              type="email"
              value={value}
              onChange={(e) =>
                onChange(e?.target?.value?.toLocaleLowerCase().trim())
              }
              placeholder="Email"
              className={`${styles.textInput} ${errors?.emailOrPhone ? styles.inputError : ""}`}
            />
            {errors?.emailOrPhone && (
              <Text
                variant="roboto14Regular"
                color="gingerBeer"
                className={styles.errorText}
              >
                {errors.emailOrPhone.message as string}
              </Text>
            )}
          </div>
        )}
      />

      <button className={styles.submitBtn} type="submit">
        <Text variant="roboto20Semibold" color="carbon">
          Log in
        </Text>
      </button>
    </>
  );
};

const StepTwo = () => {
  const {
    control,
    watch,
    formState: { errors },
  } = useFormContext();

  const verificationInputOneRef = useRef<HTMLInputElement>(null);
  const verificationInputTwoRef = useRef<HTMLInputElement>(null);
  const verificationInputThreeRef = useRef<HTMLInputElement>(null);
  const verificationInputFourRef = useRef<HTMLInputElement>(null);

  const refs = [
    verificationInputOneRef,
    verificationInputTwoRef,
    verificationInputThreeRef,
    verificationInputFourRef,
  ];

  const handleInputFocus = (
    ref: React.RefObject<HTMLInputElement | null>,
    loseFocus = false
  ) => {
    if (loseFocus) ref?.current?.blur();
    else ref?.current?.focus();
  };

  useEffect(() => {
    if (verificationInputOneRef?.current)
      handleInputFocus(verificationInputOneRef);
  }, []);

  return (
    <>
      <div className={styles.headerTitle}>
        <Text
          variant="roboto23Semibold"
          color="goldRush2"
          className={styles.hearderTitleText}
        >
          OTP
        </Text>
      </div>
      <div className={styles.parentHeader}>
        <Text variant="roboto14Regular" color="mediumGray">
          Kindly enter the OTP sent to {watch("emailOrPhone")}
        </Text>
      </div>
      <div className={styles.codeInputsContainerWithErorr}>
        <div className={styles.codeInputsContainer}>
          {refs.map((item, index) => {
            return (
              <Controller
                key={`inputNum${index}`}
                control={control}
                name={`input${index}` as keyof FormData}
                rules={{ maxLength: 1, minLength: 1, required: true }}
                render={({ field: { onChange, value, ref } }) => (
                  <input
                    maxLength={1}
                    type="number"
                    value={value}
                    className={styles.codeInput}
                    onKeyDown={(e) => {
                      switch (e.key) {
                        case "Backspace":
                          if (e.currentTarget.value) break;
                          else
                            handleInputFocus(
                              refs[index - 1] !== undefined
                                ? refs[index - 1]
                                : item
                            );
                          break;
                        case "ArrowRight":
                          e.preventDefault();
                          handleInputFocus(
                            refs[index + 1] !== undefined
                              ? refs[index + 1]
                              : item
                          );
                          break;
                        case "ArrowLeft":
                          e.preventDefault();
                          handleInputFocus(
                            refs[index - 1] !== undefined
                              ? refs[index - 1]
                              : item
                          );
                          break;
                        case "ArrowUp":
                          e.preventDefault();
                          break;
                        case "ArrowDown":
                          e.preventDefault();
                          break;
                        default:
                          if (
                            value.length >= 1 &&
                            (e.key === "0" ||
                              e.key === "1" ||
                              e.key === "2" ||
                              e.key === "3" ||
                              e.key === "4" ||
                              e.key === "5" ||
                              e.key === "6" ||
                              e.key === "7" ||
                              e.key === "8" ||
                              e.key === "9")
                          )
                            e.preventDefault();
                          break;
                      }
                    }}
                    onChange={(e) => {
                      onChange(e.target.value);
                      if (e.target.value) {
                        handleInputFocus(
                          refs[index + 1] !== undefined
                            ? refs[index + 1]
                            : item,
                          index === refs.length - 1
                        );
                      }
                    }}
                    ref={(e) => {
                      ref(e);
                      if (refs[index]) {
                        refs[index].current = e;
                      }
                    }}
                  />
                )}
              />
            );
          })}
        </div>
        {(errors?.input0 ||
          errors?.input1 ||
          errors?.input2 ||
          errors?.input3) && (
          <div className={styles.subText}>
            <Text variant="roboto18Semibold" color="gingerBeer">
              Invalid OTP
            </Text>
          </div>
        )}
      </div>
      <button className={styles.submitBtn} type="submit">
        <Text variant="roboto20Semibold" color="carbon">
          Submit
        </Text>
      </button>
    </>
  );
};

function Form() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState<string>("");
  const hideModalButtonRef = useRef<HTMLButtonElement>(null);
  const form = useForm<FormData>({
    defaultValues: {
      emailOrPhone: "",
      input0: "",
      input1: "",
      input2: "",
      input3: "",
    },
  });

  const {
    handleSubmit,
    watch,
    reset,
    formState: { isSubmitting },
  } = form;

  const emailValue = watch("emailOrPhone");
  const otpValues = watch(["input0", "input1", "input2", "input3"]);
  const onSubmit: () => Promise<void> = handleSubmit(async (data: FormData) => {
    if (!userEmail) {
      // Step 1: Send OTP
      try {
        await sendOtpToCustomer(data.emailOrPhone.split(" ").join(""));
        setUserEmail(String(data.emailOrPhone));
        showToast({ toastType: "info", title: "OTP sent successfully" });
      } catch (error) {
        console.error(error);
        showToast({ toastType: "danger", title: error as string });
      }
    } else if (userEmail && otpValues.join("").length === 4) {
      // Step 2: Verify OTP
      const otpDigits = otpValues.join("");
      try {
        const result = await customerLogin(userEmail, otpDigits);
        // Reset form and close modal on success

        // Handle successful submission
        if (result.success) {
          showToast({ toastType: "success", title: "Signed in successfully" });
          reset();
          hideModalButtonRef?.current?.click();
          router.push("/profile");
          router.refresh();
        } else {
          showToast({ toastType: "danger", title: result.message });
          console.error(result.error);
        }
      } catch (error) {
        console.error(error);
        showToast({
          toastType: "danger",
          title: "Something went wrong in login",
        });
      }
      setUserEmail("");
    }
  });

  // Determine current step based on form state
  const isStepOne =
    !userEmail || (!emailValue && !otpValues.some((val: string) => val));
  const isStepTwo =
    userEmail && (emailValue || otpValues.some((val: string) => val));

  return (
    <FormProvider {...form}>
      <div className={styles.parentInput}>
        <form action={onSubmit} noValidate>
          {isSubmitting ? (
            <div className={styles.loaderContainer}>
              <Loader size="Medium" containerStyle="" />
            </div>
          ) : (
            <>
              {isStepOne && <StepOne />}
              {isStepTwo && <StepTwo />}
            </>
          )}
        </form>

        <button
          ref={hideModalButtonRef}
          popoverTarget={"loginPopover"}
          popoverTargetAction="hide"
          style={{ display: "none" }}
        />
      </div>
    </FormProvider>
  );
}

export default function LoginModal() {
  return (
    <ModalContainer id="loginPopover" closeButtonIconSize={24}>
      <Form />
    </ModalContainer>
  );
}
