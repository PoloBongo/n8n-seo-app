export default function SeoDetails({
    text,
    className,
}: {
    text: string;
    className?: string;
}) {
    return <span className={className}>{text}</span>;
}
