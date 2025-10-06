'use client'
import Link from 'next/link'
import TextAtom from '../../components/atoms/TextAtom/TextAtom'
import { SIDEBAR_LINKS } from '../../constants/NavMenuLinks'
import styles from './styles.module.scss'
import navbarMenu from '/public/Images/navbar-menu.svg'
import { usePathname, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import { Suspense, useState } from 'react'
import { Drawer } from 'antd'
import EtisalatPinCodeModal from '../../components/organisms/EtisalatPinCodeModal'
import { useAppSelector } from '../../reducers/hooks'
import { RootState } from '../../reducers'
import useAuth from '../../hooks/useAuth'

const SideBarLayout = ({ children }: { children: React.ReactNode }) => {
  useAuth()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const newSearchParams = new URLSearchParams(searchParams.toString())

  const getUrl = () => {
    newSearchParams.delete('qid')
    newSearchParams.delete('cid')
    newSearchParams.delete('page')
    return newSearchParams.toString()
  }

  const hasProviderEtisalat = searchParams.get('provider') === 'etisalat'
  const token = useAppSelector((state: RootState) => state.auth.token)

  const [open, setOpen] = useState(false)

  const showDrawer = () => {
    setOpen(true)
  }

  const onClose = () => {
    setOpen(false)
  }

  return (
    <div className={styles.main}>
      <div className={styles.sideBarBG}>
        <div className={styles.menuHeaderContainer}>
          {SIDEBAR_LINKS.map((data, index) => (
            <Link
              className={`${styles.menuBar} ${data.href === pathname ? styles.activeButton : ''}`}
              key={index}
              href={`${data.href}?${getUrl()}`}
            >
              <Image src={data.img} alt="profile icon" width={24} height={24} />
              <TextAtom fontSize="Paragraph16" style={styles.sideBarText}>
                {data.title}
              </TextAtom>
            </Link>
          ))}
        </div>
        {hasProviderEtisalat && (
          <div className={styles.menu}>
            <Image
              src={navbarMenu}
              alt="navbarMenu"
              onClick={showDrawer}
              width={30}
              height={30}
            />
          </div>
        )}
        <Drawer onClose={onClose} open={open} placement="left">
          <div className={styles.drawerMenuHeaderContainer}>
            {SIDEBAR_LINKS.map((data, index) => (
              <Link
                className={`${styles.menuBar} ${data.href === pathname ? styles.activeButton : ''}`}
                key={index}
                href={`${data.href}?${getUrl()}`}
                onClick={onClose}
              >
                <Image
                  src={data.img}
                  alt="profile icon"
                  width={24}
                  height={24}
                />
                <TextAtom fontSize="Paragraph16" style={styles.sideBarText}>
                  {data.title}
                </TextAtom>
              </Link>
            ))}
          </div>
        </Drawer>
      </div>
      <div className={styles.spaceBlock}>
        <Suspense>
          {children}

          <EtisalatPinCodeModal
            isVisible={hasProviderEtisalat && !token}
            setIsVisible={() => {}}
          />
        </Suspense>
      </div>
    </div>
  )
}

export default SideBarLayout
