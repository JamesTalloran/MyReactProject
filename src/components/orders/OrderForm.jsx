import { FormControl, InputLabel, Select, MenuItem, Checkbox, FormControlLabel, TextField, Button } from '@mui/material'
import { useTranslation } from 'react-i18next'
export default function OrderForm({
    customerName,
    setCustomerName,
    address,
    setAddress,
    price,
    setPrice,
    status,
    setStatus,
    isPaid,
    setIsPaid,
    courier,
    setCourier,
    editingId,
    handleOrderSubmit,
    couriers,
    priceError,
    saving,
    customerNameError,
    addressError
}) {
    const { t } = useTranslation()
    return(
        
        <form className='grid grid-cols-2 gap-3' onSubmit={handleOrderSubmit}>
            <TextField
            error={Boolean(customerNameError)}
            helperText={customerNameError}
            type="text"
            value={customerName}
            placeholder={t("customer")}
            onChange={(event) => setCustomerName(event.target.value)} />
            <TextField
            error={Boolean(addressError)}
            helperText={addressError}
            type="text"
            value={address}
            placeholder={t("adres")}
            onChange={(event) => setAddress(event.target.value)} />
            <TextField
            error={Boolean(priceError)}
            helperText={priceError}
            type="number"
            value={price}
            placeholder={t("pricee")}
            onChange={(event) => setPrice(event.target.value)} />
            <FormControl fullWidth>
                <InputLabel id='status-label'>{t("status")}</InputLabel>
            <Select labelId='status-label' label='status' value={status} onChange={(event) => setStatus(event.target.value)}>
                <MenuItem value="pending">{t("pending")}</MenuItem>
                <MenuItem value="on_the_way">{t("on_the_way")}</MenuItem>
                <MenuItem value="delivered">{t("delivered")}</MenuItem>
                <MenuItem value="cancelled">{t("cancelled")}</MenuItem>
            </Select>
            </FormControl>
            <FormControlLabel
             label={t("isPaid")}
              control={
              <Checkbox
               checked={isPaid}
                onChange={(event) => setIsPaid(event.target.checked)}
                />
              }
                />
            
            <FormControl fullWidth>
            <InputLabel id='courier-label'>{t("courier")}</InputLabel>
            <Select
            labelId='courier-label'
            value={courier}
            label='Courier'
            onChange={(event) =>setCourier(event.target.value)}>
            
                <MenuItem value={""}>None</MenuItem>
            {couriers.map((item) => (
                <MenuItem key={item._id} value={item._id}>
                    {item.fullname}
                </MenuItem>
            ))}
            </Select>
            </FormControl>
            <Button  type='submit' variant='contained' color='success' sx={{marginTop: 2}} disabled={saving}>{editingId ? t("edit") : t("add")}</Button>
        </form>
    )
}