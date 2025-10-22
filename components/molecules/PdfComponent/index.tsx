import style from "./styles.module.css"
import Text from "@/components/atoms/Text"

export default function PdfComponent() {
  return (
     <div className={style.container}>
        <div className={style.parentContent}>
            <Text color="carbon" variant="roboto20Regular" className={style.head}>The Bicester Collection</Text>

            <div className={style.pdf}>
         <embed
            src="https://poshsaver.com/wp-content/uploads/2025/07/The-Bicester-Collection-Presentation-1.pdf#page=1"
            type="application/pdf"
            width="100%"
            height="100%"
          />
            </div>

        </div>
    </div>
  )
}
