import {Dialog, DialogTitle, DialogContent, DialogActions, Button} from '@mui/material'
import { useTranslation } from 'react-i18next'
export default function OrderFormDialog({ onClose, children, open, title}) {
    const { t } = useTranslation()
    return(
        <Dialog onClose={onClose} open={open}>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>{children}</DialogContent>
        <DialogActions>
            <Button type='submit' variant='contained' color='secondary' onClick={onClose}>{t("cancel")}</Button>
        </DialogActions>
        </Dialog>  
    )
}