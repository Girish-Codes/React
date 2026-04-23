import About_us from "./About_us"

export default function App() {
  const name = "Girish"
  return(
    <div>
      <About_us name = {name} age = "23" />
    </div>
  )
}