import { Select } from "antd";
import { DropdownInputAtomProps } from "./types";
import styles from "./styles.module.css";
import Text from "../Text";
import Icon from "../Icon";
import { useMemo } from "react";
import debounce from "@/utils/debounce";

export default function DropdownInput({
  className,
  containerStyle,
  onChange,
  options = [],
  value,
  placeholder = "EMPTY_STRING",
  size = "large",
  label,
  status = "",
  mode = "",
  isDisabled = false,
  defaultValue = undefined,
  onScroll = undefined,
  showSearch = false,
  onSearch = undefined,
  onFilter = undefined,
  onInputKeyDown = undefined,
  required,
  errorMsg,
  prefixIcon,
  prefixIconSize = 16.52,
  ...props
}: DropdownInputAtomProps) {
  const translatedOptions = useMemo(
    () =>
      options?.map((option) => ({
        ...option,
        value: option.value?.toString(),
        label: option.label,
      })) ?? [],
    [options]
  );

  const debouncedSearchHandler = useMemo(
    () => debounce((e) => onSearch?.(e), 500),
    []
  );

  return (
    <div className={`${containerStyle} ${prefixIcon ? styles.withPrefix : ""}`}>
      {!!label && (
        <Text
          variant="opensans14Regular"
          color="carbon"
          className={styles.label}
        >
          {label} {required && "*"}
        </Text>
      )}

      <div
        className={`${styles.inputWithIconContainer} ${styles[size]} ${className}`}
      >
        {prefixIcon && (
          <Icon
            name={prefixIcon}
            width={prefixIconSize}
            height={prefixIconSize}
            className={styles.prefixIcon}
          />
        )}

        <Select
          showSearch={showSearch}
          mode={mode || undefined}
          className={`${styles.selectInput}  ${styles[mode]} ${
            errorMsg ? styles.hasError : ""
          } `}
          placeholder={placeholder || "SELECT"}
          onChange={onChange}
          value={value}
          options={translatedOptions}
          status={status}
          disabled={isDisabled}
          defaultValue={defaultValue}
          onPopupScroll={onScroll}
          onSearch={onSearch ? debouncedSearchHandler : undefined}
          filterOption={onFilter}
          onInputKeyDown={onInputKeyDown}
          defaultActiveFirstOption={!showSearch}
          suffixIcon={<Icon name="angleDownGold" size={12} />}
          optionFilterProp="label"
          allowClear
          {...props}
        />
      </div>

      {errorMsg && (
        <div className={styles.errorMsg}>
          <Icon name="file" size={16} />
          <Text variant="opensans14Regular" color="carbon">
            {errorMsg}
          </Text>
        </div>
      )}
    </div>
  );
}

