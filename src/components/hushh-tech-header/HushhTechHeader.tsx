/**
 * HushhTechHeader — Replaced with Navbar to unify design across all pages.
 */
import React from "react";
import Navbar from "../Navbar";

interface HushhTechHeaderProps {
  showTicker?: boolean;
  className?: string;
}

const HushhTechHeader: React.FC<HushhTechHeaderProps> = ({
  className = "",
}) => {
  return <Navbar />;
};

export default HushhTechHeader;
