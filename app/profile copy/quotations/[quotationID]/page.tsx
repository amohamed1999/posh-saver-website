'use client'

import QuotationOrConfirmationDetails from '../../../../components/organisms/quotationOrConfirmationDetails'

export default function QuotationDetails({
  params,
}: {
  params: { quotationID: string }
}) {
  return <QuotationOrConfirmationDetails params={params} />
}
