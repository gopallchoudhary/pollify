import { Show, SignUpButton, SignInButton, UserButton } from "@clerk/react";
const Auth = () => {
	return (
		<div className="flex flex-col items-center justify-center gap-4">
			<Show when="signed-out">
				<div className="flex flex-col items-center justify-center gap-4">
					<div className="hover:cursor-pointer bg-blue-400 text-white rounded-md p-2 h-full w-fit">
						<SignUpButton />
					</div>

					<div className="hover:cursor-pointer bg-blue-400 text-white rounded-md p-2 w-fit">
						<SignInButton />
					</div>
				</div>
			</Show>
			<Show when="signed-in">
				<UserButton />
			</Show>
		</div>
	);
};

export default Auth;
