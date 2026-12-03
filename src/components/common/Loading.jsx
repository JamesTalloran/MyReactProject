import { useTranslation } from "react-i18next"
export default function Loading({ loading }) {
    const { t } = useTranslation()
    if(!loading) return null

    return(
        <div>
            <p>{t("loading")}</p>
        </div>
    )
}