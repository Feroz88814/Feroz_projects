import React from 'react'
import styles from './dropzone.module.scss'
import { Card } from 'react-bootstrap'
import { showToast } from '../Methods'
import Image from 'next/image'
import Drop from '../../../../public/images/drop-icon.png'
const ImageDropZone = ({
  image,
  setImage,
  title = 'Change Profile Image',
  prevImg,
  setFieldValue,
}: any) => {
  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault()
    const files = e.dataTransfer.files

    if (files && files.length > 0) {
      const droppedFile = files[0]
      if (droppedFile.type.startsWith('image/')) {
        setImage(files[0])
        setFieldValue && setFieldValue('pic', 'image')
      } else showToast('please select image only')
    }
  }

  const imageOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    const maxSize = 4 * 1024 * 1024 // 4MB in bytes

    if (files && files.length > 0) {
      const file = files[0]
      if (file.size > maxSize) {
        showToast('File size exceeds the maximum limit of 4MB.')
        return
      }

      if (file.type.startsWith('image/')) {
        setImage(file)
        setFieldValue && setFieldValue('pic', 'image')
      } else {
        showToast('Please select an image only.')
      }
    }
  }

  const [removeImage, setRemoveImage] = React.useState(false)

  const CloseIcon = ({ onClick, className }: any) => (
    <svg
      onClick={() => onClick()}
      style={{ cursor: 'pointer' }}
      className={className}
      fill-rule="evenodd"
      viewBox="64 64 896 896"
      focusable="false"
      data-icon="close"
      width="1em"
      height="1em"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        d="M799.86 166.31c.02 0 .04.02.08.06l57.69 57.7c.04.03.05.05.06.08a.12.12 0 010 .06c0
.03-.02.05-.06.09L569.93 512l287.7 287.7c.04.04.05.06.06.09a.12.12 0 010 .07c0 .02-.02.04-.06.08l-57.7
57.69c-.03.04-.05.05-.07.06a.12.12 0 01-.07 0c-.03 0-.05-.02-.09-.06L512 569.93l-287.7
 287.7c-.04.04-.06.05-.09.06a.12.12 0 01-.07 0c-.02 0-.04-.02-.08-.06l-57.69-57.7c-.04-.03-.05-.05-.06-.07a.12.12 0 
 010-.07c0-.03.02-.05.06-.09L454.07 512l-287.7-287.7c-.04-.04-.05-.06-.06-.09a.12.12 
 0 010-.07c0-.02.02-.04.06-.08l57.7-57.69c.03-.04.05-.05.07-.06a.12.12 0 01.07 0c.03 0
  .05.02.09.06L512 454.07l287.7-287.7c.04-.04.06-.05.09-.06a.12.12 0 01.07 0z"
      ></path>
    </svg>
  )

  return (
    <Card className="mt-4 p-4">
      <h3 className={styles.head}>{title}</h3>
      {prevImg && !removeImage ? (
        <div className="position-relative">
          <Image
            className="position-relative rounded border"
            src={prevImg}
            alt="profile-pic"
            width={200}
            height={200}
          />
          <CloseIcon
            className="position-absolute top-0"
            onClick={() => {
              if (confirm('Do you really want to remove profile image?')) {
                setRemoveImage(true)
                setImage('null')
                setFieldValue && setFieldValue('pic', 'image')
              }
            }}
          />
        </div>
      ) : (
        <Card.Body className="px-0">
          {image !== 'null' && image !== null && image !== undefined ? (
            <div className={styles.chosen_pic}>
              <p className="fs-20">{image?.name} </p>
              <CloseIcon
                className=""
                onClick={() =>
                  confirm('Do you really want to remove selected image') &&
                  setImage(undefined)
                }
              />
            </div>
          ) : (
            <label
              className={styles.drag_drop}
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
            >
              <Image src={Drop} alt="drop-file" />
              <h3 className="fs-24">
                Drag and drop or <span>browse</span> your files
              </h3>
              <p className="fs-18">
                File Supported: <span>JPEG/JPG , PNG , GIF </span> your files
              </p>
              <p className="fs-18 pt-2">
                Maximium upload file size: <span>4MB</span>
              </p>
              <input
                hidden
                type="file"
                accept="image/jpeg, image/jpg"
                onChange={imageOnChange}
              />
            </label>
          )}
        </Card.Body>
      )}
    </Card>
  )
}

export default ImageDropZone
