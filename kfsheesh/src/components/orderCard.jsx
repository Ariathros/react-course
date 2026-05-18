

export function OrderCard ({orderDetails, orderImage}){
    
    return(
        <div className='orderCard'>
            <img 
                className="orderImage"
                src={orderImage}></img>
            <p>{orderDetails}</p>
            <button className='orderButton'>Order</button>
        </div>
    )
}