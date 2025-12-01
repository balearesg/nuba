export default function PublicLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <div className='-mt-20 pt-16'>{children}</div>;
}
