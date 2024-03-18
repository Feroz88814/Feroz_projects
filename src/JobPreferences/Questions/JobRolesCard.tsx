import React from 'react'
import styles from './card.module.scss'

const JobRolesCard = ({ options, selectedOptions }: any) => {
  const wordsArray = options.map((option: any) => option.value)
  const selected = selectedOptions.map((el: any) => el.value)
  const filteredWordsArray = wordsArray.filter(
    (word:any) => !selected.includes(word),
  )
  const index = Math.floor(wordsArray.length / 2)


  selected.length > 0
    ? filteredWordsArray.splice(index, 0, null)
    : filteredWordsArray.splice(index, 0)

  return (
    <div className="position-relative">
      <div className={styles.card}>
        {filteredWordsArray.map((word: any) => (
          <p className="fs-40" key={word}>
            {word}
          </p>
        ))}
      </div>
      {selected.length>0&& <div className={styles.selected}>
        {selected.map((item: any) => (
          <p className="fs-40" key={item}>
            {item}
          </p>
        ))}
      </div>}
    </div>
  )
}

export default JobRolesCard
