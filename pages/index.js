import { useState } from "react";
import dynamic from "next/dynamic";
import FractalTree from "../components/fractalTree";

export const NoSSR = dynamic(() => Promise.resolve((props) => props.children), {
  ssr: false,
});

export default function Fractal() {
  return (
    <div
      style={{
        background: "rgb(31, 48, 77)",
        height: "2000px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <NoSSR>
        <FractalTree />
      </NoSSR>
    </div>
  );
}
