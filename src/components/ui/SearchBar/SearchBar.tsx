import {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { Icon } from "../Icon";
import "./SearchBar.css";

export type SearchBarState = "default" | "focus" | "fill";

export interface SearchBarProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "onSubmit" | "size"
> {
  state?: SearchBarState;
  onSearch?: (value: string) => void;
  searchButtonLabel?: string;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
  function SearchBar(
    {
      state,
      onSearch,
      onChange,
      value: valueProp,
      defaultValue,
      placeholder = "게임명 검색",
      className,
      searchButtonLabel = "검색",
      ...rest
    },
    ref,
  ) {
    const innerRef = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => innerRef.current as HTMLInputElement, []);

    const isControlled = valueProp !== undefined;
    const [internalValue, setInternalValue] = useState(
      defaultValue?.toString() ?? "",
    );
    const value = isControlled ? String(valueProp ?? "") : internalValue;
    const isFilled = value.length > 0;

    const handleChange = useCallback(
      (e: ChangeEvent<HTMLInputElement>) => {
        if (!isControlled) setInternalValue(e.target.value);
        onChange?.(e);
      },
      [isControlled, onChange],
    );

    const handleKeyDown = useCallback(
      (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter" && onSearch) {
          onSearch(e.currentTarget.value);
        }
      },
      [onSearch],
    );

    const handleSearchClick = useCallback(
      (e: MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        onSearch?.(innerRef.current?.value ?? "");
      },
      [onSearch],
    );

    const classes = ["ui-search-bar", className].filter(Boolean).join(" ");

    return (
      <div
        className={classes}
        data-state={state}
        data-filled={state ? undefined : isFilled || undefined}
      >
        <input
          ref={innerRef}
          type="search"
          className="ui-search-bar__input"
          placeholder={placeholder}
          value={isControlled ? value : undefined}
          defaultValue={isControlled ? undefined : defaultValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          {...rest}
        />
        <button
          type="button"
          className="ui-search-bar__button"
          aria-label={searchButtonLabel}
          onClick={handleSearchClick}
        >
          <Icon name="search" size={24} />
        </button>
      </div>
    );
  },
);
