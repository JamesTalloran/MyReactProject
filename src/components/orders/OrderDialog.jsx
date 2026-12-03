import Button from '@mui/material/Button'
import { Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material'
export default function OrderDialog({ onCancel, onConfirm, open }) {
    return(
        <Dialog open={open} onClose={onCancel}>
            <DialogTitle>Delete Order?</DialogTitle>
                <DialogContent>Are you sure you want to delete this order?</DialogContent>
                <DialogActions>
                <Button onClick={onCancel} variant='contained' color='warning' size='small'>Cancel</Button>
                <Button onClick={onConfirm} variant='contained' color='error' size='small'>Delete</Button>
                </DialogActions>
        </Dialog>
    )
}