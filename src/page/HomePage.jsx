
import Header from '../components/header/Header'
import Nav from '../components/Nav/Nav'
import Pizza from '../components/menu/Pizza'

function HomePage({addPizz}) {

  return (
    <>
      <Header />
      <Nav />
      <Pizza addPizz={addPizz}/>
    </>
  )
}

export default HomePage
