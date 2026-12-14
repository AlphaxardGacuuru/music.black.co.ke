import LegalDocument, { type LegalSection } from "@/components/legal/legal-document"
import { LEGAL } from "@/lib/legal"

export const isPublic = true

const sections: LegalSection[] = [
	{
		id: "about",
		title: "About these terms",
		body: (
			<>
				<p>
					These Terms of Service ("Terms") are a binding agreement between you and{" "}
					{LEGAL.operator} ("we", "us"), the operator of {LEGAL.appName} at{" "}
					<a href={LEGAL.website}>{LEGAL.website}</a> and its apps (the "Service").
					By creating an account, continuing with Google, buying content or
					otherwise using the Service, you accept these Terms and our{" "}
					<a href="/privacy">Privacy Policy</a>. If you do not agree, do not use the
					Service.
				</p>
				<p>
					These Terms are governed by the laws of Kenya, including the Consumer
					Protection Act, 2012, the Copyright Act, 2001, the Data Protection Act,
					2019 and the Computer Misuse and Cybercrimes Act, 2018. Nothing in these
					Terms takes away rights you have under those laws that cannot be waived.
				</p>
			</>
		),
	},
	{
		id: "eligibility",
		title: "Eligibility and your account",
		body: (
			<>
				<p>
					You must be at least 18 years old to use the Service, or have the consent
					and supervision of a parent or legal guardian who accepts these Terms on
					your behalf. Payments, uploads for sale and payouts are only available to
					account holders aged 18 or over.
				</p>
				<ul>
					<li>Give accurate information and keep it up to date.</li>
					<li>
						Keep your password and devices secure. You are responsible for activity
						on your account. Tell us at once at{" "}
						<a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a> if
						you think it has been compromised.
					</li>
					<li>
						Do not impersonate another person or artist, or create accounts to
						manipulate charts, likes, follows or sales.
					</li>
				</ul>
			</>
		),
	},
	{
		id: "content",
		title: "Your content",
		body: (
			<>
				<p>
					"Your content" means anything you upload or post, including songs,
					videos, albums, artwork, karaoke recordings, posts, polls, comments,
					stories and chat messages. You keep ownership of your content.
				</p>
				<p>
					You grant us a worldwide, non-exclusive, royalty-free licence to host,
					store, copy, transcode, stream, display, distribute and promote your
					content on and in connection with the Service, and to sell it to fans
					where you have listed it for sale. This licence ends when you delete the
					content or your account, except for copies that fans have already bought,
					content others have shared or replied to, and backups kept for a limited
					time.
				</p>
				<p>By uploading content you confirm that:</p>
				<ul>
					<li>
						you own it or hold every right, licence and consent needed (including
						from co-writers, producers, featured artists, labels and any person who
						appears in it) to upload it and grant the licence above;
					</li>
					<li>
						it does not infringe anyone's copyright, related rights, trade mark,
						privacy or other rights; and
					</li>
					<li>
						you are responsible for any royalties or fees owed to collective
						management organisations (such as MCSK, KAMP or PRISK) or other rights
						holders.
					</li>
				</ul>
				<p>
					Karaoke recordings of songs owned by others are for personal,
					non-commercial use within the Service only.
				</p>
			</>
		),
	},
	{
		id: "community",
		title: "Community rules",
		body: (
			<>
				<p>You must not use the Service to post, send or do anything that:</p>
				<ul>
					<li>infringes copyright or other intellectual property rights;</li>
					<li>
						is unlawful, defamatory, hateful, harassing, threatening or incites
						violence or discrimination;
					</li>
					<li>
						is sexually explicit, or sexualises or endangers children in any way;
					</li>
					<li>shares someone else's private information without consent;</li>
					<li>is spam, a scam, fraud or misleading;</li>
					<li>
						contains malware, or tries to break, overload, scrape or gain
						unauthorised access to the Service or other accounts.
					</li>
				</ul>
				<p>
					We may remove content and restrict, suspend or close accounts that break
					these rules or the law, and we may report illegal content to the
					authorities.
				</p>
			</>
		),
	},
	{
		id: "purchases",
		title: "Purchases, wallet and refunds",
		body: (
			<>
				<p>
					Prices are shown in Kenya Shillings (KES) before you buy. You top up your
					wallet through M-Pesa, processed by our payment partners, and use the
					balance to buy songs and videos. Your wallet balance is not a bank
					deposit, does not earn interest and cannot be withdrawn as cash by fans.
				</p>
				<p>
					When you buy a song or video you get a personal, non-exclusive,
					non-transferable licence to stream and download it for private,
					non-commercial use. You may not resell, publicly perform, broadcast or
					redistribute it.
				</p>
				<p>
					Because digital content is delivered immediately, purchases are final.
					If a purchase fails to deliver, is charged twice, or the content is
					materially different from its description, contact us within 14 days
					and we will credit or refund you. This does not affect your rights under
					the Consumer Protection Act, 2012.
				</p>
			</>
		),
	},
	{
		id: "artists",
		title: "Artist earnings and payouts",
		body: (
			<>
				<p>
					Artists earn the share of each sale shown in the app. Earnings are
					credited after the sale completes and can be withdrawn to the M-Pesa
					number on your account, less the transfer fee shown before you confirm.
				</p>
				<ul>
					<li>
						We may withhold, reverse or recover earnings from sales that were
						fraudulent, refunded or for content that infringes others' rights.
					</li>
					<li>
						You are responsible for declaring and paying your own taxes on your
						earnings to the Kenya Revenue Authority.
					</li>
					<li>
						Make sure your payout number is correct. We are not responsible for
						payouts sent to a number you entered incorrectly.
					</li>
				</ul>
			</>
		),
	},
	{
		id: "copyright",
		title: "Copyright complaints",
		body: (
			<>
				<p>
					If you believe content on the Service infringes your copyright, email{" "}
					<a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a> with:
					your name and contact details, the work you own, the link to the content
					you say infringes it, and a statement that the information is accurate
					and that you are the owner or are authorised to act for the owner.
				</p>
				<p>
					We will act on valid notices in line with section 35B of the Copyright
					Act, 2001, which may include removing the content and notifying the
					uploader, who may respond with a counter-notice. We close the accounts of
					repeat infringers.
				</p>
			</>
		),
	},
	{
		id: "termination",
		title: "Suspension and closing your account",
		body: (
			<>
				<p>
					You can delete your account at any time from Settings. Deleting your
					account removes your profile and content as described in our{" "}
					<a href="/privacy">Privacy Policy</a>. Withdraw any artist earnings
					before you delete your account.
				</p>
				<p>
					We may suspend or close your account if you break these Terms, if
					required by law, or to protect users or the Service. Where reasonable,
					we will tell you why and give you a chance to respond.
				</p>
			</>
		),
	},
	{
		id: "liability",
		title: "Disclaimers and liability",
		body: (
			<>
				<p>
					The Service is provided "as is" and "as available". We work to keep it
					running and secure, but we do not promise it will be uninterrupted or
					error free. Content posted by users is their responsibility, not ours.
				</p>
				<p>
					To the extent the law allows, we are not liable for indirect or
					consequential loss, loss of profits, or loss of data, and our total
					liability to you for any claim is limited to the amount you paid us in
					the 12 months before the claim. Nothing in these Terms limits liability
					for fraud, for death or personal injury caused by negligence, or any
					liability that cannot be limited under Kenyan law.
				</p>
				<p>
					You agree to compensate us for claims brought by others arising from
					content you upload or your breach of these Terms.
				</p>
			</>
		),
	},
	{
		id: "changes",
		title: "Changes to the Service and these Terms",
		body: (
			<p>
				We may update these Terms to reflect changes to the Service or the law. We
				will post the new version here, update the date above and, for material
				changes, notify you in the app or by email before they take effect. If you
				keep using the Service after that, you accept the updated Terms.
			</p>
		),
	},
	{
		id: "law",
		title: "Governing law and disputes",
		body: (
			<p>
				These Terms are governed by the laws of Kenya. If you have a complaint,
				contact us first and we will try to resolve it within 30 days. Any dispute
				we cannot resolve will be decided by the courts of Kenya.
			</p>
		),
	},
	{
		id: "contact",
		title: "Contact us",
		body: (
			<p>
				Questions about these Terms: email{" "}
				<a href={`mailto:${LEGAL.supportEmail}`}>{LEGAL.supportEmail}</a>.
			</p>
		),
	},
]

export default function Terms() {
	return (
		<LegalDocument
			title="Terms of Service"
			intro={
				<p>
					Please read these Terms carefully. They explain your rights and
					obligations when you listen to, buy, upload or sell music and videos on{" "}
					{LEGAL.appName}.
				</p>
			}
			sections={sections}
		/>
	)
}
