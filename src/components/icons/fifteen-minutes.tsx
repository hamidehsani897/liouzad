import { IconProps } from "./icons-props";

function FifteenMinutes({ className, width = 42, height = 24 }: IconProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      calcMode={className}
    >
      <path
        d="M5.76109 18.0081C7.22737 19.8324 9.47732 21 12 21C16.4183 21 20 17.4183 20 13C20 8.58172 16.4183 5 12 5C8.8806 5 6.1782 6.78536 4.85889 9.38999"
        stroke="#CCCCCC"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M5 3L2 6"
        stroke="#CCCCCC"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M22 6L19 3"
        stroke="#CCCCCC"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M6.38 18.7L4 21"
        stroke="#CCCCCC"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M17.6399 18.6699L19.9999 20.9999"
        stroke="#CCCCCC"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export default FifteenMinutes;
