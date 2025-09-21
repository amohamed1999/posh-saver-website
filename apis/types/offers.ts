export interface Offer {
  id?: number
  title: string
  slug: string
  text: string
  image: string
  terms_and_conditions: string
}

export interface GetOffersParams {
  page?: number
  page_size?: number
}
