"use client";

type Props = {
	disabled?: boolean;
	//checkoutId?: string;
	lines?: any[];
	className?: string;
};

export const CheckoutLink = ({ disabled, lines = [], className = "" }: Props) => {
	const queryParams = new URLSearchParams({
		cart: JSON.stringify(lines),
		uid: localStorage.getItem("uid") || "",
	});
	const href = `https://admin.kintah.com/modify_cart/?${queryParams.toString()}`;

	return (
		<a
			data-testid="CheckoutLink"
			aria-disabled={disabled}
			onClick={(e) => disabled && e.preventDefault()}
			href={href}
			className={`inline-block max-w-full rounded border border-transparent bg-neutral-900 px-6 py-3 text-center font-medium text-neutral-50 hover:bg-neutral-800 aria-disabled:cursor-not-allowed aria-disabled:bg-neutral-500 sm:px-16 ${className}`}
		>
			Checkout
		</a>
	);
};
