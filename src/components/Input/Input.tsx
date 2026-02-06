import React, { useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import styles from "./Input.module.css";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  clearable?: boolean;
  onClear?: () => void;
}

export const Input: React.FC<InputProps> = ({
  type = "text",
  clearable,
  onClear,
  value,
  onChange,
  ...props
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const isPassword = type === "password";
  const currentType = isPassword && isPasswordVisible ? "text" : type;

  const handleClear = () => {
    if (onClear) onClear();
  };

  return (
    <div className={styles.inputWrapper}>
      <input
        {...props}
        type={currentType}
        value={value}
        onChange={onChange}
        className={styles.inputField}
      />
      <div className={styles.actions}>
        {clearable && value && (
          <button
            type="button"
            onClick={handleClear}
            className={styles.iconBtn}
            aria-label="Clear input"
          >
            <X size={18} />
          </button>
        )}
        {isPassword && (
          <button
            type="button"
            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            className={styles.iconBtn}
            aria-label="Toggle password visibility"
          >
            {isPasswordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
};
