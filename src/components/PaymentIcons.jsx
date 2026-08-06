// Small colored "card" badges for the footer payment strip. These are drawn as plain
// rounded-rect + wordmark/shape badges (not the official logo artwork) using each
// brand's recognizable colors, so no external icon font or image request is needed.

function Badge({ children, bg }) {
  return (
    <svg
      width="42"
      height="28"
      viewBox="0 0 42 28"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="42" height="28" rx="5" fill={bg} />
      {children}
    </svg>
  );
}

export function VisaIcon() {
  return (
    <Badge bg="#1A1F71">
      <text
        x="21"
        y="18.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="11"
        fontWeight="700"
        fontStyle="italic"
        fill="#ffffff"
      >
        VISA
      </text>
    </Badge>
  );
}

export function MastercardIcon() {
  return (
    <Badge bg="#F5F5F5">
      <circle cx="17" cy="14" r="8" fill="#EB001B" />
      <circle cx="25" cy="14" r="8" fill="#F79E1B" />
      <path d="M21 7.7a8 8 0 0 1 0 12.6 8 8 0 0 1 0-12.6Z" fill="#FF5F00" />
    </Badge>
  );
}

export function PayPalIcon() {
  return (
    <Badge bg="#ffffff">
      <text
        x="21"
        y="18.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="9.5"
        fontWeight="700"
        fill="#003087"
      >
        Pay
        <tspan fill="#009cde">Pal</tspan>
      </text>
    </Badge>
  );
}

export function ApplePayIcon() {
  return (
    <Badge bg="#000000">
      <text
        x="21"
        y="18"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="9"
        fontWeight="600"
        fill="#ffffff"
      >
        Pay
      </text>
      <path
        d="M12.3 9.3c.35-.42.6-1 .53-1.58-.5.03-1.1.34-1.46.76-.32.37-.62.97-.54 1.53.55.05 1.1-.28 1.47-.71Z"
        fill="#ffffff"
      />
      <path
        d="M12.83 9.9c-.8-.05-1.48.46-1.86.46-.39 0-1-.44-1.65-.43-.85.01-1.63.5-2.06 1.27-.88 1.53-.23 3.8.63 5.05.42.61.92 1.29 1.58 1.27.63-.02.87-.41 1.63-.41.76 0 .98.41 1.65.4.68-.01 1.11-.62 1.53-1.24.48-.7.68-1.39.69-1.42-.02-.01-1.32-.51-1.33-2.02-.01-1.26 1.03-1.87 1.08-1.9-.59-.87-1.5-.97-1.82-1.03Z"
        fill="#ffffff"
      />
    </Badge>
  );
}

export function GPayIcon() {
  return (
    <Badge bg="#ffffff">
      <text
        x="21"
        y="18.5"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontSize="9.5"
        fontWeight="700"
        fill="#5F6368"
      >
        <tspan fill="#4285F4">G</tspan> Pay
      </text>
    </Badge>
  );
}
