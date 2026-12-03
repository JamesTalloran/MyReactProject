import './App.css'
import { Button, TableContainer } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { Table, TableHead, TableBody, TableRow, TableCell,  } from '@mui/material'
import Chip from '@mui/material/Chip'
import Header from './components/layout/Header'
import DashboardTabs from './components/layout/DashboardTabs'
import CourierCard from './components/couriers/CourierCard'
import OrderForm from './components/orders/OrderForm'
import ErrorMessage from './components/common/ErrorMessage'
import Loading from './components/common/Loading'
import CourierDialog from './components/couriers/CourierDialog'
import OrderDialog from './components/orders/OrderDialog'
import CourierFormDialog from './components/couriers/CourierFormDialog'
import OrderFormDialog from './components/orders/OrderFormDialog'
import CourierForm from './components/couriers/CourierForm'
import { createCourier, updateCourier, deleteCourier } from './api/CourierApi'
import { createOrder, updateOrder, deleteOrder} from './api/OrderApi'
import api from './api/axios'
import { useState, useEffect } from 'react'

function App() {
  const { t } = useTranslation()

  const [couriers, setCouriers] = useState([])

  const [orders, setOrders] = useState([])

  const [fullname, setFullname] = useState("")

  const [email, setEmail] = useState("")

  const [phone, setPhone] = useState("")

  const [vehicle, setVehicle] = useState("")

  const [customerName, setCustomerName] = useState("")

  const [address, setAddress] = useState("")

  const [price, setPrice] = useState("")

  const [status, setStatus] = useState("")

  const [isPaid, setIsPaid] = useState(false)

  const [courier, setCourier] = useState("")

  const [editingId, setEditingId] = useState("")

  const [activeTab, setActiveTab] = useState("couriers")
  
  const [error, setError] = useState("")

  const [loading, setLoading] = useState(true)

  const [selectedCourierId, setSelectedCourierId] = useState("")

  const [selectedOrderId, setSelectedOrderId] = useState("")

  const [courierDialog, setCourierDialog] = useState(false)

  const [orderDialog, setOrderDialog] = useState(false)

  const [courierFormOpen, setCourierFormOpen] = useState(false)

  const [orderFormOpen, setOrderFormOpen] = useState(false)

  const [priceError, setPriceError] = useState("")

  const [saving, setSaving] = useState(false)

  const [customerNameError, setCustomerNameError] = useState("")

  const [addressError, setAddressError] = useState("")

  function CourierFormOpening() {
      setFullname("")
      setEmail("")
      setPhone("")
      setVehicle("")
      setEditingId(null)

      setCourierFormOpen(true)
  }

  function OrderFormOpening() {
    setCustomerName("")
    setAddress("")
    setPrice("")
    setStatus("")
    setIsPaid(false)
    setCourier("")
    setEditingId(null)

    setOrderFormOpen(true)
  }

  async function handleOrderSubmit(event) {
    event.preventDefault()
    setPriceError("")
    setCustomerNameError("")
    setAddressError("")
    if(customerName.trim() === "") {
      return setCustomerNameError("Validation Error")
    }
    else if(address.trim() === "") {
      return setAddressError("Validation Error")
    }
    else if(price.trim() === "" || Number(price) <= 0) {
      return setPriceError("Validation Error")
    }

    const newOrder = {customerName, address, price: Number(price), status, isPaid, courier}
    setSaving(true)

    try {
      if(editingId) {
        const res = await updateOrder(editingId, newOrder)
        const updateOrders = orders.map((order) => {
          return order._id === editingId ? res.data : order
        })
        setOrders(updateOrders)

        setCustomerName("")
        setAddress("")
        setPrice("")
        setStatus("")
        setIsPaid(false)
        setOrderFormOpen(false)
        setCourier("")
        setError("")
        setEditingId("")
        
      }
      else {
        const res = await createOrder(newOrder)
        setOrders([...orders, res.data])

        setCustomerName("")
        setAddress("")
        setPrice("")
        setStatus("")
        setIsPaid(false)
        setOrderFormOpen(false)
        setCourier("")
        setError("")
        setEditingId("")
      }
    } catch (error) {
      if(!error.response?.data?.message) {
        return setError(error.message)
      }
      else {
        return setError(error.response?.data?.message)
      }
    } finally {
      setSaving(false)
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    
    if(fullname.trim() === "" || email.trim() === "" || phone.trim() === "" || vehicle.trim() === "") {
      return setError("Validation Error")
    }
    setSaving(true)
    const newCourier = {fullname, email, phone, vehicle}

    try {
      if(editingId) {
        const response = await updateCourier(editingId, newCourier)
        const updatedCouriers = couriers.map((courier) => {
         return courier._id === editingId ? response.data : courier
        })
        setCouriers(updatedCouriers)

        setEditingId(null)
        setCourierFormOpen(false)
        setFullname("")
        setEmail("")
        setPhone("")
        setVehicle("")
        setError("")
      }
      else {
        const response = await createCourier(newCourier)
        setCouriers([...couriers, response.data])

        setEditingId(null)
        setCourierFormOpen(false)
        setFullname("")
        setEmail("")
        setPhone("")
        setVehicle("")
        setError("")
      }
    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  async function removeOrder(id) {
    try {
      await deleteOrder(id)
      const filteredOrders = orders.filter((order) => {
        return order._id !== id
      })
      setOrders(filteredOrders)

      setOrderDialog(false)

      setError("")
    } catch (error) {
      if(!error.response?.data?.message) {
        return setError(error.message)
      }
      else {
        return setError(error.response?.data?.message)
      }
    }
  }

  async function removeCourier(id) {
    try {
      await deleteCourier(id)
      const filteredCouriers = couriers.filter((courier) => {
       return courier._id !== id
      })
      setCouriers(filteredCouriers)

      setCourierDialog(false)

      setError("")
    } catch (error) {
      if(!error.response?.data?.message) {
        return setError(error.message)
      }
      else {
        return setError(error.response?.data?.message)
      }
    }
  }

  function editOrder(order) {
    setEditingId(order._id)

      setCustomerName(order.customerName)
      setAddress(order.address)
      setPrice(String(order.price))
      setStatus(order.status)
      setIsPaid(order.isPaid)
      setCourier(order.courier ? order.courier._id : "")
      setOrderFormOpen(true)
  }

  function editCourier(courier) {
    setEditingId(courier._id)

    setFullname(courier.fullname)
    setEmail(courier.email)
    setPhone(courier.phone)
    setVehicle(courier.vehicle)
    setCourierFormOpen(true)
  }

  function selectCourier(id) {
    setSelectedCourierId(id)
    setCourierDialog(true)
  }

  function selectOrder(id) {
    setSelectedOrderId(id)
    setOrderDialog(true)
  }
  useEffect(() => {
    async function fetchData() {
      try {
      const var1 = await api.get('/couriers')
      const var2 = await api.get('/orders')
      setCouriers(var1.data.couriers)
      setOrders(var2.data.orders)
} catch (error) {
  setError(error.message)
} finally {
  setLoading(false)
}
     }
     fetchData()
  }, [])
  return(
    <div>
      <Header />
      <DashboardTabs
      activeTab={activeTab}
      setActiveTab={setActiveTab}
       />
       
       <div>
        {activeTab === "couriers" && (
          <>
          <CourierFormDialog
          open={courierFormOpen}
          onClose={() => setCourierFormOpen(false)}
          title={t("add")}>
            
            <CourierForm
            fullname={fullname}
            setFullname={setFullname}
            email={email}
            setEmail={setEmail}
            phone={phone}
            setPhone={setPhone}
            vehicle={vehicle}
            setVehicle={setVehicle}
            editingId={editingId}
            handleSubmit={handleSubmit}
            saving={saving}
            />
            
          </CourierFormDialog>
          <div className='flex justify-center'>
       <Button variant='contained' color='success' sx={{ paddingY: 2,paddingX: 6, marginTop: 3, marginBottom: 3}} onClick={CourierFormOpening} disabled={saving}>{t("add")}</Button>
       </div>
       <div className="grid grid-cols-5 gap-4">
        {couriers.map((courier) => (
          
          <CourierCard  key={courier._id} courier={courier} editCourier={editCourier} selectCourier={selectCourier}/>
        ))}
        </div>
        </>
      )}
        
       </div>
       <div>
        {activeTab === "orders" && (
          <>
          <OrderFormDialog
          open={orderFormOpen}
          onClose={() => setOrderFormOpen(false)}
          title={t("add")}
          >
          <OrderForm
          customerName={customerName}
          setCustomerName={setCustomerName}
          address={address}
          setAddress={setAddress}
          price={price}
          setPrice={setPrice}
          status={status}
          setStatus={setStatus}
          isPaid={isPaid}
          setIsPaid={setIsPaid}
          courier={courier}
          setCourier={setCourier}
          editingId={editingId}
          handleOrderSubmit={handleOrderSubmit}
          couriers={couriers}
          priceError={priceError}
          saving={saving}
          customerNameError={customerNameError}
          addressError={addressError}
           />
           </OrderFormDialog>
           <div className='flex justify-center'>
           <Button variant='contained' color='success' sx={{ paddingY: 2,paddingX: 6, marginTop: 3, marginBottom: 3}} onClick={OrderFormOpening}>{t("add")}</Button>
           </div>
            
          <TableContainer className='overflow-x-auto'>
          <Table>
            <TableHead>
              <TableRow>
                  <TableCell>{t("customerName")}</TableCell>
                  <TableCell>{t("address")}</TableCell>
                  <TableCell>{t("price")}</TableCell>
                  <TableCell>{t("status")}</TableCell>
                  <TableCell>{t("paid")}</TableCell>
                  <TableCell>{t("courier")}</TableCell>
                  <TableCell>{t("actions")}</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {orders.length === 0 ? 
              <TableRow>
              <TableCell colSpan={7}>No orders found</TableCell>
              </TableRow> : orders.map((order) => (
                <TableRow key={order._id}>
                  <TableCell>{order.customerName}</TableCell>
                  <TableCell>{order.address}</TableCell>
                  <TableCell>{new Intl.NumberFormat("ru-RU").format(order.price)}</TableCell>
                  <TableCell><Chip label={t(order.status)}></Chip></TableCell>
                  <TableCell>{order.isPaid ? t("Paid") : t("unPaid")}</TableCell>
                  <TableCell>{order.courier ? `${order.courier.fullname}  ${order.courier.phone}` : "—"}</TableCell>
                  <TableCell>
                    <div className='flex gap-3'>
                    <Button sx={{paddingX: 4}} onClick={() => editOrder(order)} type="button" variant='contained' color='warning' size='small'>{t("edit")}</Button>
                    <Button sx={{paddingX: 3}} onClick={() => selectOrder(order._id)} type='button' variant='contained' color='error' size='small'>{t("delete")}</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          </TableContainer>
        </>
        )}
       </div>
       <ErrorMessage error={error}/>
       <Loading loading={loading}/>
        {courierDialog && (
      <CourierDialog onCancel={() => setCourierDialog(false)} onConfirm={() => removeCourier(selectedCourierId) } open={courierDialog}/>
    )}
       {orderDialog && (
      <OrderDialog onCancel={() => setOrderDialog(false)} onConfirm={() => removeOrder(selectedOrderId)} open={orderDialog}/>
    )}
    </div>
  )
}

export default App