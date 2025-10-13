"use client";
import { useEffect, useRef } from "react";
import { TextInputAtomProps } from "./types";
import styles from "./styles.module.css";
import Image from "next/image";
import Text from "../Text";
import Icon from "../Icon";

export default function TextInputAtom({
  containerStyle,
  inputStyle,
  name,
  value,
  onChange,
  placeholder,
  label,
  type = "text",
  status = "default",
  errorMsg,
  reactHookFormProps,
  prefixIcon,
  prefixIconClassName,
}: TextInputAtomProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const cancelWheel = (e: WheelEvent) =>
      inputRef.current && e.preventDefault();
    inputRef?.current?.addEventListener("wheel", cancelWheel, {
      passive: false,
    });
    return () => inputRef?.current?.removeEventListener("wheel", cancelWheel);
  }, []);

  return (
    <>
      <div className={`${styles.container} ${containerStyle}`}>
        {!!label && (
          <Text
            variant="roboto14Regular"
            color="white"
            className={styles.label}
          >
            {label}
          </Text>
        )}

        <div
          className={`${styles.inputContent} ${styles[status]} ${inputStyle} ${prefixIcon ? styles.withPrefix : ""}`}
        >
          {prefixIcon && (
            <Icon
              name={prefixIcon}
              width={16.25}
              height={16.25}
              className={`${styles.prefixIcon} ${prefixIconClassName}`}
            />
          )}
          {type === "textarea" ? (
            <textarea
              name={name}
              className="TextPrimaryBlack"
              placeholder={placeholder}
              value={value}
              onChange={onChange}
              {...reactHookFormProps}
            />
          ) : (
            <input
              autoCapitalize="off"
              ref={type === "number" ? inputRef : undefined}
              onKeyDown={
                type === "number"
                  ? (evt) =>
                      ["e", "E", "+", "-", "ArrowDown", "ArrowUp"].includes(
                        evt.key
                      ) && evt.preventDefault()
                  : undefined
              }
              disabled={status === "disabled"}
              type={type}
              name={name}
              className={styles.textInput}
              placeholder={placeholder}
              value={value}
              onChange={onChange}
              {...reactHookFormProps}
            />
          )}
        </div>
      </div>
      {errorMsg && (
        <div className={styles.errorMsg}>
          <Text variant="roboto16Regular" color="red">
            {errorMsg}
          </Text>
        </div>
      )}
    </>
  );
}
