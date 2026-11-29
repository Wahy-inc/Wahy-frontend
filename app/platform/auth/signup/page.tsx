"use client";
import { useLocalization } from "@/lib/localization-context";
import { useZodResolver } from "@/app/platform/lib/use-zod-resolver";

import { ErrorBanner } from "@/components/shared/error-banner";
import { FieldInput } from "@/components/shared/field-input";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	signUpSchema,
	type SignUpValues,
} from "@/app/platform/lib/schemas/auth";
import { signUp } from "@/lib/api/auth";
import { ApiError } from "@/lib/api/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";

export default function SignUpPage() {
	const { t } = useLocalization();
	const router = useRouter();
	const [formError, setFormError] = useState<string | null>(null);
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	const {
		register,
		getValues,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<SignUpValues>({
		resolver: useZodResolver(signUpSchema),
	});

	const onSubmit = async ({ email, password, confirm_password }: SignUpValues) => {
		setFormError(null);
		try {
			await signUp({ email, password, confirm_password });
			toast.success(t("auth.signed_up"));
			router.replace("/platform/auth/signin");
		} catch (err) {
			if (err instanceof ApiError) {
				setFormError(err.message);
			} else {
				toast.error(t("common.something_went_wrong"));
			}
		}
	};

	return (
		<div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
			<Card className="w-full max-w-md">
				<CardHeader>
					<CardTitle>{t("auth.sign_up")}</CardTitle>
					<CardDescription>{t("auth.signup_desc")}</CardDescription>
				</CardHeader>
				<CardContent>
					<form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
						{formError ? <ErrorBanner message={formError} /> : null}
						<FieldInput
							label={t("auth.email_label")}
							type="email"
							placeholder={t("auth.email_placeholder")}
							required
							autoFocus
							error={errors.email?.message}
							{...register("email")}
						/>
						<FieldInput
							label={t("auth.password_label")}
							type={showPassword ? "text" : "password"}
							required
							error={errors.password?.message}
							trailingAction={
								<Button
									type="button"
									variant="ghost"
									size="icon-sm"
									className="absolute end-1 top-1/2 -translate-y-1/2"
									aria-label={t(
										showPassword ? "auth.hide_password" : "auth.show_password",
									)}
									onClick={() => setShowPassword((visible) => !visible)}
								>
									{showPassword ? (
										<EyeOff aria-hidden="true" />
									) : (
										<Eye aria-hidden="true" />
									)}
								</Button>
							}
							{...register("password")}
						/>
						<FieldInput
							label={t("auth.confirm_password")}
							type={showConfirmPassword ? "text" : "password"}
							required
							error={errors.confirm_password?.message}
							trailingAction={
								<Button
									type="button"
									variant="ghost"
									size="icon-sm"
									className="absolute end-1 top-1/2 -translate-y-1/2"
									aria-label={t(
										showConfirmPassword
											? "auth.hide_password"
											: "auth.show_password",
									)}
									onClick={() => setShowConfirmPassword((visible) => !visible)}
								>
									{showConfirmPassword ? (
										<EyeOff aria-hidden="true" />
									) : (
										<Eye aria-hidden="true" />
									)}
								</Button>
							}
							{...register("confirm_password", {
								validate: (value) =>
									value === getValues("password") ||
									t("auth.password_mismatch"),
							})}
						/>
						<Button type="submit" disabled={isSubmitting}>
							{isSubmitting ? t("auth.signing_up") : t("auth.sign_up")}
						</Button>
					</form>
					<div className="mt-6 flex flex-col items-center gap-2 border-t pt-4 text-sm">
						<Link href="/platform/auth/signin" className="text-primary hover:underline">
							{t("auth.already_have_account")}
						</Link>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
