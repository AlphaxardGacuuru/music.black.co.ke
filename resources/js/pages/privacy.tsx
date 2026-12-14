import LegalDocument, { type LegalSection } from "@/components/legal/legal-document"
import { LEGAL } from "@/lib/legal"

export const isPublic = true

const sections: LegalSection[] = [
	{
		id: "who-we-are",
		title: "Who we are",
		body: (
			<p>
				{LEGAL.appName} is operated by {LEGAL.operator} in Kenya. We are the data
				controller for the personal data described in this policy, and we process
				it in line with the Data Protection Act, 2019 and its regulations. For
				anything about your data, email{" "}
				<a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>.
			</p>
		),
	},
	{
		id: "data-we-collect",
		title: "Data we collect",
		body: (
			<>
				<p>
					<strong>Account data:</strong> your name, email address, password (stored
					only as a secure hash), username, phone number, gender, date of birth,
					location, bio, profile photo and backdrop, account type (fan or artist)
					and settings. If you continue with Google, we receive your name, email
					address, profile photo and Google account ID.
				</p>
				<p>
					<strong>Content:</strong> songs, videos, albums, artwork, karaoke
					recordings (which contain your voice), posts, polls, comments, likes,
					follows, stories, chat messages and support tickets.
				</p>
				<p>
					<strong>Payment data:</strong> M-Pesa top-ups and payouts, including the
					phone number, the payer name returned by M-Pesa, amounts, transaction
					references, purchases and your payout number. We do not see or store your
					M-Pesa PIN.
				</p>
				<p>
					<strong>Usage and device data:</strong> IP address, browser and device
					type, log in history, when you were last active, searches, stories
					viewed, and push notification subscriptions.
				</p>
			</>
		),
	},
	{
		id: "how-we-use",
		title: "How we use your data and our legal bases",
		body: (
			<ul>
				<li>
					<strong>To provide the Service</strong> (performance of our contract with
					you): creating your account, hosting and streaming content, processing
					purchases, crediting and paying out artist earnings, chats and
					notifications.
				</li>
				<li>
					<strong>To keep the Service safe</strong> (legitimate interests):
					securing accounts, preventing fraud and abuse, and enforcing our Terms.
				</li>
				<li>
					<strong>To improve the Service</strong> (legitimate interests):
					understanding how features are used, fixing errors and monitoring
					performance.
				</li>
				<li>
					<strong>To meet legal obligations:</strong> keeping financial records,
					responding to lawful requests and handling copyright notices.
				</li>
				<li>
					<strong>With your consent:</strong> push notifications and optional
					emails. You can withdraw consent at any time in Settings or your browser.
				</li>
			</ul>
		),
	},
	{
		id: "public",
		title: "What other people can see",
		body: (
			<p>
				Your name, username, profile photo, backdrop, bio, and the content you post
				publicly (songs, videos, karaoke, posts, comments, likes and follows) can be
				seen by other users and by visitors without an account. Your email
				address, phone number and wallet balance are not shown on your public
				profile. Chat messages are visible to the people in the conversation.
			</p>
		),
	},
	{
		id: "sharing",
		title: "Who we share data with",
		body: (
			<>
				<p>
					We do not sell your personal data. We share it only with service
					providers who process it on our behalf under contract, and only as needed:
				</p>
				<ul>
					<li>Google, for Google sign-in;</li>
					<li>Kopo Kopo and Safaricom, for M-Pesa payments and payouts;</li>
					<li>Mailgun, to send emails;</li>
					<li>
						browser push services (such as Google, Apple and Mozilla), to deliver
						push notifications;
					</li>
					<li>
						our hosting provider, and Laravel Nightwatch for error and performance
						monitoring;
					</li>
					<li>Bunny Fonts, which serves the fonts used by the app.</li>
				</ul>
				<p>
					We may also disclose data when required by law, a court order or a
					lawful request from a public authority, or to protect the rights and
					safety of our users or the public.
				</p>
			</>
		),
	},
	{
		id: "transfers",
		title: "Transfers outside Kenya",
		body: (
			<p>
				Some of our providers store or process data outside Kenya, for example in
				the European Union or the United States. When we transfer data abroad we
				do so in line with Part VI of the Data Protection Act, 2019, relying on
				providers that offer appropriate safeguards for personal data.
			</p>
		),
	},
	{
		id: "retention",
		title: "How long we keep data",
		body: (
			<ul>
				<li>
					Account data and content: for as long as your account is open. When you
					delete your account we delete or anonymise it, except where we must keep
					it.
				</li>
				<li>
					Payment and payout records: up to 7 years, to meet tax and accounting
					obligations.
				</li>
				<li>
					Security and log in logs: up to 12 months, unless needed to investigate
					an incident.
				</li>
				<li>Backups are overwritten on a rolling basis.</li>
			</ul>
		),
	},
	{
		id: "security",
		title: "How we protect your data",
		body: (
			<p>
				We use encryption in transit (HTTPS), hashed passwords, optional two-factor
				authentication, access controls and monitoring to protect your data. No
				system is perfectly secure. If a breach is likely to put you at risk, we
				will notify you and the Office of the Data Protection Commissioner as the
				law requires.
			</p>
		),
	},
	{
		id: "rights",
		title: "Your rights",
		body: (
			<>
				<p>Under the Data Protection Act, 2019 you have the right to:</p>
				<ul>
					<li>be informed of how your data is used;</li>
					<li>access the personal data we hold about you;</li>
					<li>have inaccurate or misleading data corrected;</li>
					<li>have your data deleted;</li>
					<li>object to or restrict processing of your data;</li>
					<li>receive your data in a portable format; and</li>
					<li>withdraw consent where we rely on it.</li>
				</ul>
				<p>
					You can update most details and delete your account in Settings. For
					anything else, email{" "}
					<a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>. We will
					respond within the time the law requires. If you are not satisfied, you
					can complain to the Office of the Data Protection Commissioner at{" "}
					<a
						href="https://www.odpc.go.ke"
						target="_blank"
						rel="noreferrer">
						www.odpc.go.ke
					</a>
					.
				</p>
			</>
		),
	},
	{
		id: "cookies",
		title: "Cookies and local storage",
		body: (
			<>
				<p>
					We use only the cookies and browser storage needed to run the Service:
				</p>
				<ul>
					<li>session and security (XSRF) cookies that keep you logged in;</li>
					<li>your log in token, saved in your browser's local storage;</li>
					<li>your theme and sidebar preferences; and</li>
					<li>a referral cookie that remembers who invited you.</li>
				</ul>
				<p>
					We do not use advertising or third-party tracking cookies. You can clear
					cookies and site data in your browser at any time, which will log you
					out.
				</p>
			</>
		),
	},
	{
		id: "children",
		title: "Children",
		body: (
			<p>
				The Service is meant for people aged 18 and over. Anyone younger may only
				use it with the consent and supervision of a parent or guardian. If you
				believe a child has given us personal data without that consent, contact
				us and we will delete it.
			</p>
		),
	},
	{
		id: "changes",
		title: "Changes to this policy",
		body: (
			<p>
				We may update this policy from time to time. We will post the new version
				here and update the date above. For material changes we will also notify
				you in the app or by email.
			</p>
		),
	},
]

export default function Privacy() {
	return (
		<LegalDocument
			title="Privacy Policy"
			intro={
				<p>
					This policy explains what personal data {LEGAL.appName} collects, why,
					who we share it with and the rights you have over it.
				</p>
			}
			sections={sections}
		/>
	)
}
