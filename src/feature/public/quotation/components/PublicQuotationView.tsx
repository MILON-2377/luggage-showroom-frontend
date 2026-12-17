"use client";

import { useState } from "react";

import { usePublicQuotation } from "../hooks/usePublicQuotation";
import { useQuotationActions } from "../hooks/useQuotationActions";
import type {
  AcceptQuotationFormValues,
  QuotationChangeRequestFormValues,
  RejectQuotationFormValues,
} from "../schemas/quotation.schema";
import { canRespondToQuotation } from "../utils/quotation.utils";
import QuotationActionBar from "./actions/QuotationActionBar";
import QuotationDecisionBanner from "./actions/QuotationDecisionBanner";
import AcceptQuotationDialog from "./dialogs/AcceptQuotationDialog";
import ChangeRequestDialog from "./dialogs/ChangeRequestDialog";
import RejectQuotationDialog from "./dialogs/RejectQuotationDialog";
import QuotationHeader from "./header/QuotationHeader";
import QuotationItemList from "./items/QuotationItemList";
import QuotationErrorState from "./states/QuotationErrorState";
import QuotationLoadingState from "./states/QuotationLoadingState";
import QuotationTermsCard from "./summary/QuotationTermsCard";
import QuotationTotalsCard from "./summary/QuotationTotalsCard";

interface PublicQuotationViewProps {
  token: string;
}

type ActiveModal = "accept" | "reject" | "change" | null;

export default function PublicQuotationView({
  token,
}: PublicQuotationViewProps) {
  const { quotation, isLoading, error, refetch, patchStatus } =
    usePublicQuotation(token);

  const {
    isDownloadingPdf,
    pdfError,
    mutation,
    resetMutationState,
    downloadPdf,
    submitAccept,
    submitReject,
    submitChangeRequest,
  } = useQuotationActions(token);

  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [actionTimestamp, setActionTimestamp] = useState<string | null>(null);
  const [changeRequestSubmitted, setChangeRequestSubmitted] = useState(false);

  function openModal(modal: ActiveModal) {
    resetMutationState();
    setActiveModal(modal);
  }

  function closeModal() {
    if (mutation.isSubmitting) return;
    resetMutationState();
    setActiveModal(null);
  }

  async function handleAcceptSubmit(values: AcceptQuotationFormValues) {
    const res = await submitAccept(values);
    if (!res) return;
    patchStatus(res.status);
    setActionTimestamp(res.accepted_at);
    setActiveModal(null);
  }

  async function handleRejectSubmit(values: RejectQuotationFormValues) {
    const res = await submitReject(values);
    if (!res) return;
    patchStatus(res.status);
    setActionTimestamp(res.rejected_at);
    setActiveModal(null);
  }

  async function handleChangeRequestSubmit(
    values: QuotationChangeRequestFormValues,
  ) {
    const res = await submitChangeRequest(values);
    if (!res) return;
    setChangeRequestSubmitted(true);
    setActiveModal(null);
  }

  if (isLoading) {
    return <QuotationLoadingState />;
  }

  if (error || !quotation) {
    return (
      <QuotationErrorState
        error={
          error ?? {
            status: 404,
            message: "Quotation not found or link has expired.",
          }
        }
        onRetry={refetch}
      />
    );
  }

  const version = quotation.current_version;
  const allowResponse = canRespondToQuotation(
    quotation.status,
    quotation.valid_until,
  );

  return (
    <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <QuotationHeader
        quotation={quotation}
        isDownloadingPdf={isDownloadingPdf}
        pdfError={pdfError}
        onDownloadPdf={() =>
          downloadPdf(`${quotation.quotation_number}.pdf`)
        }
      />

      <QuotationDecisionBanner
        status={quotation.status}
        validUntil={quotation.valid_until}
        actionTimestamp={actionTimestamp}
        changeRequestSubmitted={changeRequestSubmitted}
      />

      {allowResponse && (
        <QuotationActionBar
          disabled={mutation.isSubmitting}
          onOpenAccept={() => openModal("accept")}
          onOpenChangeRequest={() => openModal("change")}
          onOpenReject={() => openModal("reject")}
        />
      )}

      <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
        <div className="lg:col-span-2">
          <QuotationItemList
            items={version.items}
            currency={version.currency}
          />
        </div>

        <aside className="space-y-6">
          <QuotationTotalsCard version={version} />
          <QuotationTermsCard version={version} />
        </aside>
      </div>

      <AcceptQuotationDialog
        open={activeModal === "accept"}
        quotationNumber={quotation.quotation_number}
        mutation={mutation}
        onClose={closeModal}
        onSubmit={handleAcceptSubmit}
      />

      <RejectQuotationDialog
        open={activeModal === "reject"}
        quotationNumber={quotation.quotation_number}
        mutation={mutation}
        onClose={closeModal}
        onSubmit={handleRejectSubmit}
      />

      <ChangeRequestDialog
        open={activeModal === "change"}
        quotationNumber={quotation.quotation_number}
        mutation={mutation}
        onClose={closeModal}
        onSubmit={handleChangeRequestSubmit}
      />
    </main>
  );
}