import {
	Field,
	FieldContent,
	FieldError,
	FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";
import { forwardRef } from "react";

interface FieldInputProps extends ComponentProps<typeof Input> {
	label: string;
	/** Error message shown under the field; also marks the input invalid. */
	error?: string;
	required?: boolean;
	trailingAction?: ReactNode;
}

export const FieldInput = forwardRef<HTMLInputElement, FieldInputProps>(
	function FieldInput(
		{ label, error, required, trailingAction, id, className, ...props },
		ref,
	) {
		const inputId = id ?? props.name;
		return (
			<Field className="gap-1.5">
				<FieldLabel htmlFor={inputId}>
					{label}
					{required ? <span className="text-destructive">*</span> : null}
				</FieldLabel>
				<FieldContent>
					{trailingAction ? (
						<div className="relative">
							<Input
								ref={ref}
								id={inputId}
								aria-invalid={error ? true : undefined}
								className={cn(className, "pe-10")}
								{...props}
							/>
							{trailingAction}
						</div>
					) : (
						<Input
							ref={ref}
							id={inputId}
							aria-invalid={error ? true : undefined}
							className={className}
							{...props}
						/>
					)}
					<FieldError className="text-xs">{error}</FieldError>
				</FieldContent>
			</Field>
		);
	},
);
