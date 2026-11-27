import Cards from "./Cards";

function Watches()
{
    return(
<>
<h1>Watches</h1>

<div className="container">
<Cards name="Casio"  image="https://www.bing.com/th/id/OIP.R3rkRf6pX1D5V6mD8jwO_AHaE8?w=193&h=135&c=8&rs=1&qlt=90&o=6&dpr=1.4&pid=ImgAns&rm=2" price="Price :8,999"/>
<Cards name="Timex" image="https://th.bing.com/th/id/OIP.1ends_Ff5BUPfjUdw4m9qAHaE8?w=187&h=125&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3" price="Price :10,999"/>
<Cards name="Titan" image="https://th.bing.com/th/id/OIP.e0XeUuk8Vc1oRYEdBra4bgHaHa?w=236&h=180&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3" price="Price :17,000"/>
</div>
</>
   )
}

export default Watches;