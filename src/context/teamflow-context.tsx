"use client";
import React, { createContext, useContext } from "react";

interface TeamFlowContextValue {}

const TeamFlowContext = createContext<TeamFlowContextValue | null>(null);

export function TeamFlowProvider({ children }: { children: React.ReactNode }) {
  const name = "Deepak";
  return <TeamFlowContext.Provider value={{name}}>
    {children}
  </TeamFlowContext.Provider>
}

export function useTeamFlow() {
  const ctx = useContext(TeamFlowContext);
  if (!ctx) {
    throw new Error("useTeamFlow must be used inside TeamFlowProvider");
  }

  return ctx;
}
