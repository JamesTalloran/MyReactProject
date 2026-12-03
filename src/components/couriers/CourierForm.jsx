import Button from '@mui/material/Button'
import { TextField } from '@mui/material'
import { useTranslation } from 'react-i18next'
export default function CourierForm({
    fullname,
    setFullname,
    email,
    setEmail,
    phone,
    setPhone,
    vehicle,
    setVehicle,
    handleSubmit,
    editingId
}) {
    const { t } = useTranslation()
    return(
        <form className='grid grid-cols-2 gap-3' onSubmit={handleSubmit}>
            <TextField
            type="text"
            value={fullname}
            placeholder={t("fullname")}
            onChange={(event) => {setFullname(event.target.value)}} />
            <TextField
            type="email"
            placeholder={t("email")}
            value={email}
            onChange={(event) => {setEmail(event.target.value)}} />
            <TextField
            type="tel"
            placeholder={t("phone")}
            value={phone}
            onChange={(event) => {setPhone(event.target.value)}} />
            <TextField
            type="text"
            placeholder={t("vehicle")}
            value={vehicle}
            onChange={(event) => {setVehicle(event.target.value)}} />
            <Button type="submit" variant='contained' color='success'>{editingId ? t("edit") : t("add")}</Button>
        </form>
    )
}