import Image from 'next/image'
import styles from '../DashboardLayout/navbarCustom/navbarCustom.module.scss'
import Avatar from '../../../public/images/avatar.png'

const UserInfo = ({ name, role, image }: any) => (
  <div style={{background:'inherit'}} className={styles.authorInfo}>
    <Image
      className={`${styles['act-author-profile']}`}
      height={40}
      width={40}
      src={image || Avatar}
      alt=""
      priority
    />
    <div>
      <h6 className="fs-16 mb-0">{name}</h6>
      <span className={`fs-12 txt-blue-50 ${styles.authorDesignation}`}>
        {role}
      </span>
    </div>
  </div>
)
export default UserInfo
