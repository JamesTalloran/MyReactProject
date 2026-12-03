import Button from '@mui/material/Button'
import { useTranslation } from 'react-i18next'
export default function OrderCard({order, editOrder, selectOrder }) {
    const { t } = useTranslation()
    return(
            <div>
                <h2>{order.customerName}</h2>
                <p>{order.address}</p>
                <p>{new Intl.NumberFormat("ru-RU").format(order.price)}</p>
                <p>{t(order.status)}</p>
                <p>{order.isPaid ? t("Paid") : t("unPaid")}</p>
                <p>{order.courier ? order.courier.fullname : "—"}</p>
                <Button onClick={() => editOrder(order)} type="button" variant='contained' color='warning' size='small'>{t("edit")}</Button>
                <Button onClick={() => selectOrder(order._id)} type='button' variant='contained' color='error' size='small'>{t("delete")}</Button>
            </div>
    )
}