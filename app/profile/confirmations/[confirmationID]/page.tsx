'use client'

import QuotationOrConfirmationDetails from '../../../../components/organisms/quotationOrConfirmationDetails'

export default function ConfirmationDetails({
  params,
}: {
  params: { confirmationID: string }
}) {
  return <QuotationOrConfirmationDetails params={params} />
}
