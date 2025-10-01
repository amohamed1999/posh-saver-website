"use client";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { LoginModalProps } from "./types";
import styles from "./styles.module.css";
import ModalWrapper from "../../molecules/ModalWrapper";
// import { isValidPhoneNumber, parsePhoneNumber } from 'react-phone-number-input'
import {
  useCustomerLoginMutation,
  useSendOtpToCustomerMutation,
} from "../../../apis/services/auth";
// import Loader from "../../atoms/Loader";
// import handleErrors from "../../../utils/handleErrors";
import Text from "@/components/atoms/Text";
import Input from "@/components/atoms/Input";
import Loader from "@/components/atoms/Loader";
import loginHandler from "@/utils/loginHandler";

const StepOne = ({
  currentStep,
  setCurrentStep,
  setUserLoginEmailOrPhone,
  id,
}: {
  currentStep: number;
  setCurrentStep: Dispatch<SetStateAction<number>>;
  setUserLoginEmailOrPhone: Dispatch<SetStateAction<string>>;
  id: string;
}) => {
  // const [showInstructionText, setShowInstructionText] = useState(false)
  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm();

  useEffect(() => {
    
  }, [errors]);

  const [sendOtpToCustomer, { isLoading: isSendOtpToCustomerLoading }] =
    useSendOtpToCustomerMutation();

  const onSubmit = (data: any) => {
    
    sendOtpToCustomer({
      phone_or_email: String(data.emailOrPhone).split(" ").join(""),
    })
      .unwrap()
      .then(() => {
        setCurrentStep(currentStep + 1);
        setUserLoginEmailOrPhone(String(data.emailOrPhone).split(" ").join(""));
      })
      .catch((err: any) => {
        // handleErrors(err);
        
      });
  };

  if (isSendOtpToCustomerLoading) return <Loader size="Medium" />;

  return (
    <form onSubmit={handleSubmit(onSubmit)} id={id}>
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
          validate: (value) => {
             
            return /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/.test(
              value
            )
              ? true
              : "Invalid Email";
          },
        }}
        render={({ field: { onChange, value } }) => (
          <Input
            type="text"
            value={value}
            onChange={(e) => {
              onChange(e?.target?.value?.toLocaleLowerCase().trim());
            }}
            placeholder="Email"
            errorMsg={errors?.emailOrPhone?.message as string}
          />
        )}
      />

      <button className={styles.submitBtn} type="submit">
        <Text variant="roboto20SemiboldAlt" color="black4">
          Log in
        </Text>
      </button>
    </form>
  );
};

const StepTwo = ({
  userLoginEmail,
  currentStep,
  setCurrentStep,
  id,
}: {
  currentStep: number;
  userLoginEmail: string;
  setCurrentStep: Dispatch<SetStateAction<number>>;
  id: string;
}) => {
  const [customerLogin, { isLoading }] = useCustomerLoginMutation();

  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm();
  const verificationInputOneRef = useRef(null);
  const verificationInputTwoRef = useRef(null);
  const verificationInputThreeRef = useRef(null);
  const verificationInputFourRef = useRef(null);

  const refs = [
    verificationInputOneRef,
    verificationInputTwoRef,
    verificationInputThreeRef,
    verificationInputFourRef,
  ];

  const handleInputFocus = (ref: any, loseFocus = false) => {
    if (loseFocus) ref?.current?.blur();
    else ref?.current?.focus();
  };

  useEffect(() => {
    if (verificationInputOneRef?.current)
      handleInputFocus(verificationInputOneRef);
  }, [verificationInputOneRef]);

  const onSubmit = (data: any) => {
    const otpDigits = Object.values(data).join("");

    const requestData = {
      phone_or_email: userLoginEmail,
      otp: otpDigits,
    };

    customerLogin(requestData)
      .unwrap()
      .then((tokens: any) => {
        if (tokens) {
          loginHandler({
            token: tokens.access_token,
            refreshToken: tokens.refresh_token,
          });
          setCurrentStep(currentStep + 1);
          window.location.href = "/profile";
        }
      })
      .catch((err: any) => {
        
      });
  };

  if (isLoading) return <Loader size="Medium" />;

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} id={id}>
      <div className={styles.headerTitle}>
        <Text
          variant="roboto23Semibold"
          color="goldRush2"
          className={styles.hearderTitleText}
        >
          OTP
        </Text>
      </div>
      <Text
        variant="opensans12RegularWide"
        color="gray"
        className={styles.subText}
      >
        Kindly enter the OTP sent to email
      </Text>
      <div className={styles.codeInputsContainerWithErorr}>
        <div className={styles.codeInputsContainer}>
          {refs.map((item, index) => {
            return (
              <Controller
                key={`inputNum${index}`}
                control={control}
                name={`input${index}`}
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
                      // @ts-ignore
                      refs[index].current = e;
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
          <Text
            color="armadillo"
            variant="roboto18Semibold"
            className={styles.subText}
          >
            Invalid OTP
          </Text>
        )}
      </div>
      <button className={styles.submitBtn} type="submit">
        <Text variant="roboto20Regular" color="blackPearl4">
          Submit
        </Text>
      </button>
    </form>
  );
};

export default function LoginModal({
  isVisible = false,
  setIsVisible,
  id,
}: LoginModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [userLoginEmail, setUserLoginEmailOrPhone] = useState("");
  const STEPS = [
    <StepOne
      key="stepOne"
      currentStep={currentStep}
      setCurrentStep={setCurrentStep}
      id={id}
      setUserLoginEmailOrPhone={setUserLoginEmailOrPhone}
    />,
    <StepTwo
      key="stepTwo"
      currentStep={currentStep}
      id={id}
      setCurrentStep={setCurrentStep}
      userLoginEmail={userLoginEmail}
    />,
  ];

  if (currentStep === STEPS.length) {
    setCurrentStep(0);
    setIsVisible?.(false);
  }

  return <ModalWrapper id={id}>{STEPS[currentStep]}</ModalWrapper>;
}
