import type React from "react";
import { useCallback, useMemo, useReducer, useRef, useState } from "react";

type ErrorState = {
	[key: string]: string;
};
type Validator = {
	[key: string]: (value: string) => string;
};
type Action = {
	field?: string;
	type: string;
	value?: string;
};

type FormState = Record<string, string>;

const reducer = (state: FormState, action: Action): FormState => {
	switch (action.type) {
		case "updateFieldValue":
			if (action.field) {
				return { ...state, [action.field]: action.value ?? "" };
			}
			return state;
		default:
			return {};
	}
};

export default function useForm(initial: FormState, textClassNames: string) {
	const [state, dispatch] = useReducer(reducer, initial || {});
	const [errors, setErrors] = useState<ErrorState>({});
	const validators = useRef<Validator>({});

	const updateFieldValue = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
		const { value } = e.target;
		if (validators.current[field]) {
			const error = validators.current[field](value);

			if (error) {
				setErrors({ ...errors, [field]: error });
			} else {
				delete errors[field];
				setErrors({ ...errors });
			}
		}
		dispatch({ type: "updateFieldValue", field, value });
	};

	const reset = useCallback(() => {
		dispatch({ type: "reset" });
		setErrors({});
		validators.current = {};
	}, []);

	const noErrors = useMemo(() => Object.keys(errors).length === 0, [errors]);

	const valueExists = (fields: string[]) => fields.every((field) => state[field]);

	const registerField = (
		key: string,
		options?: {
			placeholder?: string;
			validator?: (value: string) => string;
		}
	) => {
		if (options?.validator) {
			validators.current[key] = options.validator;
		}
		return {
			value: state[key],
			onChange: updateFieldValue(key),
			error: errors[key] || "",
			autoComplete: key,
			placeholder: options?.placeholder || key,
			name: key,
			"aria-label": key,
			"aria-invalid": !!errors[key],
			"aria-describedby": errors[key] ? `${key}-error` : undefined,
			className: textClassNames + (errors[key] ? " border-destructive" : ""),
		};
	};
	return {
		state,
		errors,
		noErrors,
		registerField,
		reset,
		valueExists,
	};
}
