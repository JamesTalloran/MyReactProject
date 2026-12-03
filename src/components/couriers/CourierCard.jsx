import Button from '@mui/material/Button'
import { useTranslation } from 'react-i18next'
export default function CourierCard({courier, editCourier, selectCourier}) {
    const { t } = useTranslation()
    return(
            <div className="flex flex-col gap-4 bg-blue-950 text-white p-6 w-75 h-auto text-center text-xl rounded-2xl">
            <h2>{courier.fullname}</h2>
            <p>{courier.email}</p>
            <p>{courier.phone}</p>
            <p>{courier.vehicle}</p>
            <Button onClick={() => editCourier(courier)} type='button' variant='contained' color='warning' size='small'>{t("edit")}</Button>
            <Button onClick={() => selectCourier(courier._id)} type='button' variant='contained' color='error' size='small'>{t("delete")}</Button>
            </div>
    )
}