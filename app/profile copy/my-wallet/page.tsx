'use client'
import { useState } from 'react'
import arrowDown from '/public/Images/arrowDown.svg'
import { Collapse } from 'react-bootstrap'
import TextAtom from '../../../components/atoms/TextAtom/TextAtom'
import ImageAtom from '../../../components/atoms/ImageAtom/ImageAtom'
import styles from './styles.module.scss'
import useAuth from '../../../hooks/useAuth'
import { useGetCustomersQuery } from '../../../apis/services/customers'
import SpinnerAtom from '../../../components/atoms/SpinnerAtom'
import { useAppSelector } from '../../../reducers/hooks'
import dayjs from 'dayjs'
import Link from 'next/link'

const MyWallet = () => {
  useAuth()
  const [isOpen, setIsOpen] = useState(false)
  const [isInActiveBalance, setisInActiveBalance] = useState(false)

  const Token = useAppSelector((state) => state.auth.token)

  const { data: userData, isLoading: CustomerDataLoading } =
    useGetCustomersQuery({ page_size: 1 }, { skip: !Token })

  if (CustomerDataLoading) {
    return (
      <div className="d-flex justify-content-center">
        <SpinnerAtom size="Medium" />
      </div>
    )
  }

  return (
    <div className={styles.WalletBG}>
      {/* Wallet Balance */}
      <div className="d-flex flex-column gap-3">
        <TextAtom color="DarkText" fontSize="Headline24">
          Wallet Balance
        </TextAtom>

        <table className={styles.balanceTable}>
          <tr>
            <th>Status</th>
            <th>
              <div className="d-flex align-items-center gap-2">
                <div className={styles.greenCircle} />
                Active
              </div>
            </th>
            <th>
              <div className="d-flex align-items-center gap-2">
                <div className={styles.redCircle} />
                Inactive
              </div>
            </th>
          </tr>
          {Object.keys(
            userData?.results?.[0]?.wallet_currencies_active ?? {}
          ).map((currency) => (
            <tr key={currency}>
              <td>{currency.toUpperCase()}</td>
              <td>
                {userData?.results?.[0]?.wallet_currencies_active?.[currency] ??
                  0}
              </td>

              <td>
                {userData?.results?.[0]?.wallet_currencies_inactive?.[
                  currency
                ] ?? 0}
              </td>
            </tr>
          ))}
        </table>
      </div>
      {/* Active Balance */}
      <div>
        <a
          className={`${styles.rowContainer} text-decoration-none ${styles.cursorPointer}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-controls={`collapse`}
          aria-expanded={isOpen}
        >
          <div className={styles.dataContainer}>
            <TextAtom
              color="DarkText"
              fontSize="Headline24"
              style={styles.first}
            >
              Active balance
            </TextAtom>
          </div>
          <div className={styles.editIconContainer}>
            <ImageAtom
              src={arrowDown}
              alt="edit icon"
              width={24}
              height={24}
              stylesContainer={isOpen ? styles.arrows : ''}
            />
          </div>
        </a>

        <Collapse in={isOpen} className="mt-4">
          <div id={`collapse`} className={styles.activeBalance_TableContainer}>
            <table>
              <tr>
                <th>
                  <div className="d-flex align-items-center gap-2">
                    <div className={styles.greenCircle} />
                    Wallet Amount
                  </div>
                </th>
                <th>Type</th>
              </tr>
              {Object.keys(
                userData?.results?.[0]?.wallet_types_active ?? {}
              ).map((data) => (
                <tr key={data}>
                  <td>
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: 'GBP',
                    }).format(
                      userData?.results?.[0]?.wallet_types_active?.[data] ?? 0
                    )}
                  </td>
                  <td>
                    {data
                      ?.split('_')
                      ?.map(
                        (item) =>
                          item[0]?.toUpperCase() + item.slice(1, item.length)
                      )
                      ?.join(' ')}
                  </td>
                </tr>
              ))}
            </table>
          </div>
        </Collapse>
      </div>

      {/* Inactive Balance */}
      <div>
        <a
          className={`${styles.rowContainer} text-decoration-none ${styles.cursorPointer}`}
          onClick={() => setisInActiveBalance(!isInActiveBalance)}
          aria-controls={`inActive-Balance`}
          aria-expanded={isInActiveBalance}
        >
          <div className={styles.dataContainer}>
            <TextAtom
              color="DarkText"
              fontSize="Headline24"
              style={styles.first}
            >
              Inactive balance
            </TextAtom>
          </div>
          <div className={styles.editIconContainer}>
            <ImageAtom
              src={arrowDown}
              alt="edit icon"
              width={24}
              height={24}
              stylesContainer={isInActiveBalance ? styles.arrows : ''}
            />
          </div>
        </a>

        <Collapse in={isInActiveBalance} className="mt-4">
          <div
            id={`inActive-Balance`}
            className={`${styles.activeBalance_TableContainer} ${styles.inActiveBalance}`}
          >
            <table>
              <tr>
                <th>
                  <div className="d-flex align-items-center gap-2">
                    <div className={styles.redCircle} />
                    Wallet Amount
                  </div>
                </th>
                <th>Type</th>
              </tr>
              {Object.keys(
                userData?.results?.[0]?.wallet_types_inactive ?? {}
              ).map((value) => (
                <tr key={value}>
                  <td>
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: 'GBP',
                    }).format(
                      userData?.results?.[0]?.wallet_types_inactive?.[value] ??
                        0
                    )}
                  </td>
                  <td>
                    {value
                      ?.split('_')
                      ?.map(
                        (item) =>
                          item[0]?.toUpperCase() + item.slice(1, item.length)
                      )
                      ?.join(' ')}
                  </td>
                </tr>
              ))}
            </table>
          </div>
        </Collapse>
      </div>

      {/* Transactions */}

      <div
        className={`d-flex flex-column gap-3 ${styles.transactionsContainer}`}
      >
        <TextAtom color="DarkText" fontSize="Headline24">
          Transactions
        </TextAtom>

        <table>
          <tr>
            <th>Quotation ID</th>
            <th>Date</th>
            <th>Service</th>
            <th>Type</th>
            <th>Amount Used</th>
            <th>Amount Remaining</th>
            <th>Status</th>
          </tr>
          {userData?.results?.[0].wallet_history?.map((history, index) => (
            <tr key={String(history.general_quotation_id) + String(index)}>
              <td>
                <Link
                  className="Gold"
                  href={`quotations/${history.general_quotation_numeric_id}`}
                >
                  {history.general_quotation_id}
                </Link>
              </td>
              <td>
                {history.date ? dayjs(history.date).format('DD/MM/YYYY') : '-'}
              </td>
              <td> {history.service} </td>
              <td>
                {' '}
                {history.amount_type_name
                  ?.split('_')
                  ?.map(
                    (item) =>
                      item[0]?.toUpperCase() + item.slice(1, item.length)
                  )
                  ?.join(' ')}{' '}
              </td>
              <td>
                {history.amount_used} {history.curency}{' '}
              </td>
              <td>
                {history.amount_remaining} {history.curency}{' '}
              </td>
              <td>
                <div
                  className={`d-flex align-items-center gap-2 ${history.is_active ? styles.greenText : styles.redText}`}
                >
                  <div
                    className={
                      history.is_active ? styles.greenCircle : styles.redCircle
                    }
                  />

                  {history.is_active ? 'Active' : 'Inactive'}
                </div>
              </td>
            </tr>
          ))}
        </table>
      </div>
    </div>
  )
}

export default MyWallet
