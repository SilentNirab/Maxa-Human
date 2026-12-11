"use client";

import React, { createContext, useContext, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ShieldCheck, MessageCircle } from "lucide-react";

export type ModalMode =
  | "book"
  | "login"
  | "quiz"
  | "score"
  | "whatsapp"
  | "safety"
  | null;

interface ActionModalState {
  mode: ModalMode;
  contextLabel?: string;
}

interface ActionModalContextValue {
  openModal: (mode: Exclude<ModalMode, null>, contextLabel?: string) => void;
  closeModal: () => void;
}

const ActionModalContext = createContext<ActionModalContextValue | null>(null);

export function useActionModal() {
  const ctx = useContext(ActionModalContext);
  if (!ctx) {
    throw new Error("useActionModal must be used inside ActionModalProvider");
  }
  return ctx;
}

export function ActionModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, setState] = useState<ActionModalState>({ mode: null });
  const [submitted, setSubmitted] = useState(false);

  const openModal = (
    mode: Exclude<ModalMode, null>,
    contextLabel?: string
  ) => {
    setSubmitted(false);
    setState({ mode, contextLabel });
  };

  const closeModal = () => {
    setState({ mode: null });
    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <ActionModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      <Dialog
        open={state.mode !== null}
        onOpenChange={(open) => !open && closeModal()}
      >
        <DialogContent className="max-w-[480px]">
          {state.mode === "safety" ? (
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#eef3fc] px-3 py-1.5 text-[13px] font-medium text-[#1259b0] mb-4">
                <ShieldCheck className="h-4 w-4" />
                UAE MOH Clinical Guidelines
              </div>
              <DialogTitle>Important Safety Information</DialogTitle>
              <DialogDescription className="text-[#030405]/70 space-y-3 mt-3">
                <p>
                  All peptide therapies and prescription treatments on Maxa
                  Human require a clinical intake and review by a UAE-licensed
                  physician.
                </p>
                <p>
                  Treatments are dispensed only when medically appropriate by a
                  licensed UAE pharmacy partner. Do not use if you are pregnant,
                  nursing, or have active contraindications without physician
                  clearance.
                </p>
              </DialogDescription>
              <div className="mt-6 flex justify-end">
                <Button size="md" onClick={closeModal}>
                  Understood
                </Button>
              </div>
            </div>
          ) : state.mode === "whatsapp" ? (
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#e3f6ec] px-3 py-1.5 text-[13px] font-medium text-[#12b86b] mb-4">
                <MessageCircle className="h-4 w-4" />
                Medical Care Team · Avg. reply 3 min
              </div>
              <DialogTitle>Chat with Maxa Human on WhatsApp</DialogTitle>
              <DialogDescription>
                Our clinical coordinators and licensed nurses in Dubai &amp; Abu
                Dhabi are available 7 days a week from 7:00 AM to 10:00 PM GST.
              </DialogDescription>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href="https://wa.me/971500000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeModal}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#030405] px-6 text-[16px] font-medium text-white hover:bg-[#1a1d21] transition-colors"
                >
                  Open WhatsApp Chat
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Button variant="subtle" size="md" onClick={closeModal}>
                  Close
                </Button>
              </div>
            </div>
          ) : submitted ? (
            <div className="py-4 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#e3f6ec] text-[#12b86b]">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <DialogTitle>Request received</DialogTitle>
              <DialogDescription>
                {state.mode === "login"
                  ? "Check your email or WhatsApp for your one-time sign-in link."
                  : "A Maxa Human care coordinator will confirm your UAE home visit slot or clinical intake on WhatsApp shortly."}
              </DialogDescription>
              <Button className="mt-6 w-full" size="md" onClick={closeModal}>
                Done
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <DialogTitle>
                  {state.mode === "login"
                    ? "Log in to Maxa Human"
                    : state.mode === "quiz"
                    ? "Start your clinical intake"
                    : state.mode === "score"
                    ? "Get your free Health Score"
                    : state.contextLabel
                    ? `Book · ${state.contextLabel}`
                    : "Book your home blood test"}
                </DialogTitle>
                <DialogDescription>
                  {state.mode === "login"
                    ? "Enter your email or UAE mobile number to receive a secure sign-in code."
                    : "Takes less than 2 minutes. Licensed UAE nurses & doctors."}
                </DialogDescription>
              </div>

              {state.mode !== "login" && (
                <div>
                  <label className="block text-[14px] font-medium text-[#030405] mb-1.5">
                    Full name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Tariq Al Mansoor"
                    className="w-full h-12 rounded-xl border border-black/15 bg-[#f6f6f6] px-4 text-[15px] text-[#030405] placeholder:text-black/40 focus:border-[#1259b0] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
              )}

              <div>
                <label className="block text-[14px] font-medium text-[#030405] mb-1.5">
                  Email or UAE Mobile (+971)
                </label>
                <input
                  required
                  type="text"
                  placeholder="name@example.com or +971 50 000 0000"
                  className="w-full h-12 rounded-xl border border-black/15 bg-[#f6f6f6] px-4 text-[15px] text-[#030405] placeholder:text-black/40 focus:border-[#1259b0] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              {state.mode === "book" && (
                <div>
                  <label className="block text-[14px] font-medium text-[#030405] mb-1.5">
                    Emirate
                  </label>
                  <select className="w-full h-12 rounded-xl border border-black/15 bg-[#f6f6f6] px-4 text-[15px] text-[#030405] focus:border-[#1259b0] focus:bg-white focus:outline-none transition-colors">
                    <option>Dubai</option>
                    <option>Abu Dhabi</option>
                    <option>Sharjah</option>
                    <option>Ajman / Ras Al Khaimah</option>
                  </select>
                </div>
              )}

              <Button type="submit" className="w-full mt-2" size="md">
                {state.mode === "login"
                  ? "Send sign-in code"
                  : state.mode === "quiz"
                  ? "Continue to medical intake"
                  : state.mode === "score"
                  ? "Start 2-minute assessment"
                  : "Continue to time slot"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </ActionModalContext.Provider>
  );
}
