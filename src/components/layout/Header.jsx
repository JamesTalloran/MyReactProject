import { useTranslation } from "react-i18next"
import i18n from "../../i18n/i18n"
export default function Header() {
    const [ t ] = useTranslation()

    function changeLanguage(lang) {
    i18n.changeLanguage(lang)
    localStorage.setItem(
      "language",
      lang
    )
  }
    return(
        <div className="flex justify-between items-center p-6 bg-slate-950 text-white gap-4 flex-col md:flex-row">
        <div>
        <h2 className="text-3xl font-semibold pb-2">{t("header")}</h2>
        <p>{t("text")}</p>
        </div>
        <div className="flex gap-5">
            <button className="bg-blue-900 p-2 font-bold rounded-full" onClick={() => changeLanguage("uz")}>UZ</button>
            <button className="bg-green-800 p-2 font-bold rounded-full" onClick={() => changeLanguage("en")}>EN</button>
        <nav>
            <ul className="flex gap-5 text-2xl">
                <li>{t("dashboard")}</li>
                <li>{t("couriers")}</li>
                <li>{t("orders")}</li>
            </ul>
        </nav>
        </div>
        </div>
    )
}