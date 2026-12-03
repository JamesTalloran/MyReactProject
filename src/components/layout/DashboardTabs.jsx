import { useTranslation } from "react-i18next"
export default function DashboardTabs({
    activeTab,
    setActiveTab
}) {

    const { t } = useTranslation()
   return(
        <nav className="flex gap-5 w-full">
           <button onClick={() => {setActiveTab('couriers')}} className={`${activeTab === "couriers" ? "bg-slate-800" : "bg-slate-600"} w-full text-3xl text-white p-10 text-center cursor-pointer hover:bg-slate-600 transition-colors rounded-2xl`}>{t("couriers")}</button>
           <button onClick={() => {setActiveTab('orders')}} className={`${activeTab === "orders" ? "bg-slate-800" : "bg-slate-600" } w-full text-3xl text-white p-10 text-center cursor-pointer hover:bg-slate-600 transition-colors rounded-2xl`}>{t("orders")}</button>
        </nav>
    ) 
}
