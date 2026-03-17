import { Separator } from "@/components/ui/separator";

interface SectionTitleProps {
	title: string;
	subtitle?: string;
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
	return (
		<div className="mb-10">
			<h2 className="font-pixel text-lg sm:text-xl text-pixel-orange pixel-text-shadow mb-2">
				<span className="text-pixel-teal mr-2">&gt;&gt;&gt;</span>
				{title}
			</h2>
			{subtitle && (
				<p className="text-sm text-muted-foreground font-mono ml-8">
					{subtitle}
				</p>
			)}
			<Separator className="mt-4 border-dashed" />
		</div>
	);
}
