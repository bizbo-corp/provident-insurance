"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Dialog } from "radix-ui";
import { GlassDetails } from "@/components/sections/claim-parts";
import { Button } from "@/components/ui/button";
import { CLAIMS_PATH, claimInfo, claimRoutes } from "@/content/claims";

/** True once the button on /claims opened the dialog in this visit, so closing can go Back rather than add a page. */
let openedHere = false;

/**
 * On the Claims page, Windscreen or Glass Claims Only opens the glass claim steps in a dialog over
 * /claims, at its own address, /claims/windscreen, so the business can still link straight to it.
 * Closing goes back to /claims: with Back when the button opened it, or in place when a link did.
 */
export function ClaimsGlassDialog({ open }: { open: boolean }) {
  const router = useRouter();
  const close = () => {
    if (openedHere) {
      openedHere = false;
      router.back();
    } else router.replace(CLAIMS_PATH, { scroll: false });
  };

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && close()}>
      <Button asChild variant="outline" size="wide" className="w-full text-center sm:w-auto">
        <Link href={claimRoutes.glass} scroll={false} onClick={() => (openedHere = true)}>
          {claimInfo.glass.buttonLabel}
        </Link>
      </Button>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-100 bg-black/40 backdrop-blur-sm" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-100 max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-card bg-white p-6 text-dark-grey shadow-lg md:p-8">
          <Dialog.Title className="pr-8 text-2xl font-bold text-primary-dark">{claimInfo.glass.title}</Dialog.Title>
          <Dialog.Description className="mt-3">{claimInfo.glass.intro}</Dialog.Description>
          <GlassDetails />
          <Dialog.Close
            aria-label={claimInfo.closeLabel}
            className="absolute top-4 right-4 rounded-full p-2 hover:bg-light-grey"
          >
            <X className="size-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
