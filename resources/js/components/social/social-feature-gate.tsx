import type { ReactNode } from "react"
import { PageHeader } from "@/components/social/page-header"
import { GlassCard } from "@/components/ui/glass-card"
import { Head } from "@/lib/spa"
import {
	type SocialFeature,
	useSocialFeatureEnabled,
} from "@/queries/social-features"

const TITLES: Record<SocialFeature, string> = {
	stories: "Stories",
	chats: "Chat",
}

type Props = {
	feature: SocialFeature
	children: ReactNode
}

/**
 * Renders a stories or chat page only while an admin has that feature on,
 * so the page's own requests aren't made while it's off.
 */
export function SocialFeatureGate({ feature, children }: Props) {
	const enabled = useSocialFeatureEnabled(feature)

	if (enabled) {
		return children
	}

	return (
		<>
			<Head title={TITLES[feature]} />

			<div className="mx-auto max-w-2xl space-y-4">
				<PageHeader title={TITLES[feature]} />
				<GlassCard className="p-6 text-center text-sm text-muted-foreground">
					{TITLES[feature]} {feature === "stories" ? "are" : "is"} switched off
					for now.
				</GlassCard>
			</div>
		</>
	)
}
