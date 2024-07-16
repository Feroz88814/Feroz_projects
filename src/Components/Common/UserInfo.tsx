import Image from 'next/image'
import styles from '../DashboardLayout/navbarCustom/navbarCustom.module.scss'
import Avatar from '../../../public/images/avatar.png'
import DIcon from '../../../public/images/svg/dashboard/DropDown.svg'

const UserInfo = ({ name, role, image }: any) => (
  <div style={{ background: 'inherit' }} className={styles.authorInfo}>
    <Image
      className={`${styles['act-author-profile']}`}
      height={40}
      width={40}
      src={image || Avatar}
      alt=""
      priority
    />

    <div className="text-start">
      <h6 className="fs-16 mb-0">{name}</h6>
      <span className={`fs-12 txt-blue-50 ${styles.authorDesignation}`}>
        {role}
      </span>
    </div>
    <Image src={DIcon} alt="Icon" className="mt-1" />
  </div>
)
export default UserInfo
