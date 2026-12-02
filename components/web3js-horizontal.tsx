/**
 * Web3.js logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/web3js) · Artwork: official-github (other).
 * Web3.js is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const Web3jsHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 3840 2160" {...props}><path d="M2447.8 635c-51.2-29.6-97.1-44-136.2-49.8-10.2-22.3-35.2-48.5-86-77.5-166.7-95.2-333.3-1-333.3-1L1670 635l111.1 64.1 222.2-128.3s55.6-32.1 111.1 0c55.6 32.1 0 64.2 0 64.2l-222.2 128.3 111.1 64.1L2225.7 699c3.3-1.9 57.1-31 110.9.1 55.6 32.1 0 64.1 0 64.1l-222.2 128.3 111.1 64.2 277.8-160.4s111.1-64.1-55.5-160.3" style={{
    fill: "#f16822"
  }} /><path d="M1670 635s-55.6 32.1-55.6 96.2v320.4s0 64.2-55.6 32.1-55.6-96.2-55.6-96.2V667.1q0-6 .6-11.7c6.1-56.4 54.9-84.6 54.9-84.6l-111.1-64.1s-.1 0-.2.1c-3.3 1.9-55.4 34-55.4 96.1v320.4s0 64.2-55.6 32.1-55.6-96.2-55.6-96.2V538.8c0-64.1 55.6-96.2 55.6-96.2l-111.1-64.2s-55.6 32.1-55.6 96.2V795s0 192.5 166.7 288.7c51.1 29.5 86.5 31.8 111.1 20.9 24.6 39.3 60 77.9 111.1 107.4 166.7 96.2 166.7-96.2 166.7-96.2V795.4c0-64.2 55.6-96.2 55.6-96.2z" style={{
    fill: "#808285"
  }} /><path d="m1836.7 924.4 111.1 64.1v128.3l-111.1-64.1z" style={{
    fill: "#bcbec0"
  }} /><path d="M2114.4 891.6s-55.6 32.1-55.6 96.2v320.4s0 64.2-55.6 32.1-55.6-96.2-55.6-96.2l-111.1-64.2s0 192.5 166.7 288.7 166.7-96.2 166.7-96.2V1052c0-64.1 55.6-96.2 55.6-96.2zm333.4 320.7 222.2 128.3v-128.3L2447.8 1084s-166.7-93.8-166.7 96.2 166.7 288.7 166.7 288.7l55.6 32.1s55.6 32.1 55.6 96.2c0 64.2-55.6 32.1-55.6 32.1L2281.1 1501v128.3l222.2 128.3s166.7 96.2 166.7-96.2-111.1-256.6-111.1-256.6l-111.1-64.1s-55.6-32.1-55.6-96.2c0-64.3 55.6-32.2 55.6-32.2" style={{
    fill: "#bcbec0"
  }} /></svg>;

export function Web3jsHorizontalLogo({
  title = "Web3.js",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <Web3jsHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default Web3jsHorizontalLogo;
