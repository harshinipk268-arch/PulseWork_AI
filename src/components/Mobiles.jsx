import Cards from "./Cards";
function Mobiles()
{
    return(
     <>
<h1>Mobiles</h1>

<div className="container">
<Cards name="Apple"  image="https://th.bing.com/th/id/OIP.wmUMscXWxWNYh8W4FrU2TQHaE7?w=236&h=180&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3" price=" Price :70,999"/>
<Cards name="Vivo" image="https://th.bing.com/th/id/OIP.vTlro5gwPFao4DUeDpriVQHaHL?w=203&h=197&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3" price="Price :60,000"/>
<Cards name="Samsung" image="https://th.bing.com/th/id/OIP.jZpR_5wcr85yJ7EP9rXMTwHaE9?w=295&h=198&c=7&r=0&o=7&dpr=1.4&pid=1.7&rm=3" price="Price :20,568"/>

</div>
</>
    )
}
export default Mobiles