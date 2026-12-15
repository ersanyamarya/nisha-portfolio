import {
	FacebookLegacyIcon,
	FacebookShareButton,
	LinkedinLegacyIcon,
	LinkedinShareButton,
	WhatsappLegacyIcon,
	WhatsappShareButton,
	XLegacyIcon,
	XShareButton,
} from "react-share";

type ShareButtonsProps = {
	description: string;
	url: string;
};

export default function ShareButtons({ url, description }: ShareButtonsProps) {
	return (
		<div className="bg-card text-card-foreground absolute top-16 right-4 z-10 mx-auto hidden min-w-40 flex-col items-start justify-center gap-4 rounded-lg px-8 py-4 shadow-[var(--elevation-surface)] backdrop-blur-md group-hover:flex [&_button]:flex [&_button]:items-center [&_button]:justify-center [&_button]:gap-4 [&_button:hover]:shadow-none [&_button:hover]:[filter:drop-shadow(0px_2px_10px_rgba(41,37,36,0.25))] [&_span]:text-xl [&_span]:leading-[4rem]">
			<LinkedinShareButton url={url}>
				<LinkedinLegacyIcon round={true} size={32} /> <span>LinkedIn</span>
			</LinkedinShareButton>

			<XShareButton text={description} url={url}>
				<XLegacyIcon round={true} size={32} /> <span>Twitter</span>
			</XShareButton>

			<WhatsappShareButton message={description} url={url}>
				<WhatsappLegacyIcon round={true} size={32} /> <span>Whatsapp</span>
			</WhatsappShareButton>

			<FacebookShareButton title={description} url={url}>
				<FacebookLegacyIcon round={true} size={32} /> <span>Facebook</span>
			</FacebookShareButton>
		</div>
	);
}
