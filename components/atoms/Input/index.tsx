import React from "react";
import styles from "./styles.module.css";
import Icon from "../Icon";
import Text from "../Text";
import { TextInputAtomProps } from "./types";

function Input({
  className,
  required,
  placeholder = "EMPTY_STRING",
  errorMsg,
  value,
  onChange,
  type = "text",
  prefixIcon,
  register,
  prefixIconSize = 16.52,
}: TextInputAtomProps) {
  return (
    <div>
      <div className={`${styles.inputContainer} ${className}`}>
        {prefixIcon && (
          <Icon
            name={prefixIcon}
            width={prefixIconSize}
            height={prefixIconSize}
            className={styles.prefixIcon}
          />
        )}
        <input
          type={type}
          className={styles.input}
          value={value}
          onChange={onChange}
          {...register}
          placeholder={placeholder}
        />
      </div>
      {errorMsg && (
        <div className={styles.errorMsg}>
          <Text variant="opensans14Regular" color="goldRush2">
            {errorMsg}
          </Text>
        </div>
      )}
    </div>
  );
}

export default Input;
