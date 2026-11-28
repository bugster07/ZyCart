
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  LockKeyhole,
  CheckCircle2,
  ArrowLeft
} from "lucide-react";

import PasswordInput from "../components/auth/PasswordInput";

const resetSchema = z.object({
  password: z
    .string()
    .min(8, "Password must contain at least 8 characters"),

  confirmPassword: z.string(),
}).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  }
);

function ResetPassword() {
  const { token } = useParams();

  const [isUpdated, setIsUpdated] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(resetSchema),
  });

  const onSubmit = async (data) => {

    console.log("Reset token:", token);

    console.log("New password submitted");

    // Backend reset-password API will be integrated later.

    setIsUpdated(true);
  };

  return (
    <div>

      {isUpdated ? (

        /* SUCCESS STATE */

        <div className="text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
            <CheckCircle2 size={34} />
          </div>

          <h1 className="mt-6 text-3xl font-bold text-slate-900">
            Password Updated!
          </h1>

          <p className="mt-4 text-sm leading-7 text-slate-500">
            Your password has been updated successfully.
            You can now login using your new password.
          </p>

          <Link
            to="/login"
            className="mt-8 inline-flex w-full items-center justify-center rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Continue to Login
          </Link>

        </div>

      ) : (

        <>

          {/* ICON */}

          <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <LockKeyhole size={27} />
          </div>

          {/* HEADING */}

          <div className="mb-8">

            <p className="mb-3 text-sm font-semibold text-blue-600">
              ACCOUNT SECURITY
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Set new password
            </h1>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Create a new password for your ZyCart account.
              Make sure it is strong and secure.
            </p>

          </div>

          {/* FORM */}

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5"
          >

            <PasswordInput
              label="New Password"
              registration={register("password")}
              error={errors.password?.message}
              placeholder="Enter new password"
            />

            <PasswordInput
              label="Confirm New Password"
              registration={register("confirmPassword")}
              error={errors.confirmPassword?.message}
              placeholder="Confirm new password"
            />

            {/* PASSWORD REQUIREMENTS */}

            <div className="rounded-xl bg-slate-50 p-4">

              <p className="text-xs font-semibold text-slate-700">
                Password requirements
              </p>

              <ul className="mt-3 space-y-2 text-xs text-slate-500">
                <li>• At least 8 characters</li>
                <li>• Both passwords must match</li>
                <li>• Use a unique password</li>
              </ul>

            </div>

            {/* SUBMIT */}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 disabled:opacity-60"
            >
              {isSubmitting
                ? "Updating..."
                : "Update Password"}
            </button>

          </form>

          {/* BACK TO LOGIN */}

          <Link
            to="/login"
            className="mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-600"
          >
            <ArrowLeft size={16} />
            Back to Login
          </Link>

        </>

      )}

    </div>
  );
}

export default ResetPassword;
