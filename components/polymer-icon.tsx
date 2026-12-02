/**
 * Polymer logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/polymer) · Artwork: official-site (other).
 * Polymer is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PolymerIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 160" {...props}><path d="M93.1 4.3H49.4L5.7 80l43.7 75.7h43.7l65.6-113.6L180.6 80l-43.7 75.7h43.7L224.3 80 180.6 4.3h-43.7L71.3 117.9 49.4 80z" style={{
    fill: "#fff"
  }} /><path d="m115 42.1 21.8-37.8 21.9 37.8z" style={{
    opacity: 0.8,
    fill: "#f52757"
  }} /><path d="M115 42.1 136.8 80l21.9-37.9z" style={{
    fill: "#f52757",
    opacity: 0.7
  }} /><path d="M93.1 80 115 42.1 136.8 80z" style={{
    fill: "#f52757",
    opacity: 0.6
  }} /><path d="m49.4 4.3 21.9 37.8L93.1 4.3z" style={{
    opacity: 0.68,
    fill: "#1e88e5"
  }} /><path d="M27.6 42.1 49.4 4.3l21.9 37.8z" style={{
    opacity: 0.76,
    fill: "#1e88e5"
  }} /><path d="M27.6 42.1 49.4 80l21.9-37.9z" style={{
    fill: "#1e88e5",
    opacity: 0.84
  }} /><path d="m5.7 80 21.9-37.9L49.4 80z" style={{
    fill: "#1e88e5",
    opacity: 0.94
  }} /><path d="m93.1 80 21.9 37.9L136.8 80z" style={{
    opacity: 0.65,
    fill: "#f52757"
  }} /><path d="M71.3 117.9 93.1 80l21.9 37.9z" style={{
    fill: "#f52757",
    opacity: 0.7
  }} /><path d="m71.3 117.9 21.8 37.8 21.9-37.8z" style={{
    opacity: 0.8,
    fill: "#f52757"
  }} /><path d="m49.4 155.7 21.9-37.8 21.8 37.8z" style={{
    fill: "#f52757"
  }} /><path d="m5.7 80 21.9 37.9L49.4 80z" style={{
    fill: "#1e88e5"
  }} /><path d="m180.6 155.7-21.9-37.8-21.8 37.8z" style={{
    opacity: 0.68,
    fill: "#1e88e5"
  }} /><path d="m202.4 117.9-21.8 37.8-21.9-37.8z" style={{
    opacity: 0.76,
    fill: "#1e88e5"
  }} /><path d="M202.4 117.9 180.6 80l-21.9 37.9z" style={{
    fill: "#1e88e5",
    opacity: 0.84
  }} /><path d="m224.3 80-21.9 37.9L180.6 80z" style={{
    fill: "#1e88e5",
    opacity: 0.94
  }} /><path d="m224.3 80-21.9-37.9L180.6 80z" style={{
    fill: "#1e88e5"
  }} /><path d="M71.3 117.9 49.4 80l-21.8 37.9z" style={{
    opacity: 0.92,
    fill: "#0d47a1"
  }} /><path d="m71.3 117.9-21.9 37.8-21.8-37.8z" style={{
    fill: "#0d47a1"
  }} /><path d="m136.8 4.3 21.9 37.8 21.9-37.8z" style={{
    fill: "#f52757"
  }} /><path d="M202.4 42.1 180.6 4.3l-21.9 37.8z" style={{
    fill: "#0d47a1"
  }} /><path d="M202.4 42.1 180.6 80l-21.9-37.9z" style={{
    opacity: 0.92,
    fill: "#0d47a1"
  }} /></svg>;

export function PolymerIconLogo({
  title = "Polymer",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PolymerIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PolymerIconLogo;
