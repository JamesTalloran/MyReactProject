import {Dialog, DialogTitle, DialogContent, DialogActions, Button} from '@mui/material'
export default function CourierDialog({ onCancel, onConfirm, open }) {
    return(
            <Dialog open={open}>
                <DialogTitle>Delete Courier?</DialogTitle>
                <DialogContent>Are you sure you want to delete this courier?</DialogContent>
                    <DialogActions>
                <Button onClick={onCancel} variant='contained' color='warning'>Cancel</Button>
                <Button onClick={onConfirm} variant='contained' color='error'>Delete</Button>
                </DialogActions>
            </Dialog>
    )
}