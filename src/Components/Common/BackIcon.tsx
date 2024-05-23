


interface BackIconProps {
  strokeColor?: string;
  onClick?: React.MouseEventHandler<SVGSVGElement>;
  className?: string;
}
const BackIcon: React.FC<BackIconProps> = ({ strokeColor = "#000000", onClick, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    onClick={onClick}
    className={className}
    style={{ cursor: onClick ? 'pointer' : 'default' }}
  >
    <path
      d="M20 12H4M4 12L10 18M4 12L10 6"
      stroke={strokeColor}
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
)

export default BackIcon
