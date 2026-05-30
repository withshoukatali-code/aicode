import { jsx } from "react/jsx-runtime";
const logo = "/assets/logo-CFcbL_No.png";
function Logo({ className = "" }) {
  return /* @__PURE__ */ jsx("a", { href: "#top", className: `inline-flex items-center ${className}`, children: /* @__PURE__ */ jsx(
    "img",
    {
      src: logo,
      alt: "Innovative Academy",
      className: "h-10 md:h-12 w-auto"
    }
  ) });
}
export {
  Logo as L
};
