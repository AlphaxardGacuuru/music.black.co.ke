import { Head } from "@/lib/spa"
import Heading from "@/components/heading"
import { Card, CardContent } from "@/components/ui/card"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import toast from "@/lib/toast"
import {
	type SocialFeature,
	useSocialFeatures,
	useToggleSocialFeature,
} from "@/queries/social-features"

const FEATURES: {
	feature: SocialFeature
	name: string
	on: string
	off: string
}[] = [
	{
		feature: "stories",
		name: "Stories",
		on: "Stories show on the home page, and musicians can post them. The daily story goes out at 7am.",
		off: "Stories are hidden, nobody can post one, and the daily story isn't posted.",
	},
	{
		feature: "chats",
		name: "Chats",
		on: "Signed-in users can message each other.",
		off: "Chat is hidden and no messages can be sent.",
	},
]

export default function AdminSocialFeatures() {
	const { data, isLoading } = useSocialFeatures()
	const toggle = useToggleSocialFeature()

	function handleToggle(feature: SocialFeature, enabled: boolean) {
		toggle.mutate(
			{ [feature]: enabled },
			{
				onSuccess: (response) => toast.success(response.message),
				onError: () => toast.error("Couldn't change the switch"),
			}
		)
	}

	return (
		<>
			<Head title="Stories and chats" />

			<div className="space-y-6">
				<Heading
					variant="small"
					title="Stories and chats"
					description="Turn stories and chats on or off for everyone"
				/>

				<Card>
					<CardContent className="space-y-6">
						{isLoading || !data ? (
							<Spinner />
						) : (
							FEATURES.map(({ feature, name, on, off }) => (
								<div
									key={feature}
									className="flex items-center justify-between gap-4">
									<div className="space-y-1">
										<p className="font-medium">{name}</p>
										<p className="text-sm text-muted-foreground">
											{data[feature] ? on : off}
										</p>
									</div>

									{/* Enabled Start */}
									<Switch
										checked={data[feature]}
										disabled={toggle.isPending}
										onCheckedChange={(enabled) =>
											handleToggle(feature, enabled)
										}
										aria-label={name}
									/>
									{/* Enabled End */}
								</div>
							))
						)}
					</CardContent>
				</Card>
			</div>
		</>
	)
}
