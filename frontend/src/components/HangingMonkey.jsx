
import './HangingMonkey.css'

function HangingMonkey() {
  return (
    <div className="hanging-monkey" aria-hidden="true">
      <div className="monkey-rope"></div>

      <div className="monkey">
        <div className="monkey-arm left"></div>
        <div className="monkey-arm right"></div>

        <div className="monkey-head">
          <div className="monkey-ear left"></div>
          <div className="monkey-ear right"></div>
          <div className="monkey-face">
            <div className="monkey-eye left"></div>
            <div className="monkey-eye right"></div>
            <div className="monkey-muzzle">
              <div className="monkey-nose"></div>
              <div className="monkey-smile"></div>
            </div>
          </div>
        </div>

        <div className="monkey-body"></div>
        <div className="monkey-leg left"></div>
        <div className="monkey-leg right"></div>
        <div className="monkey-tail"></div>
      </div>
    </div>
  )
}

export default HangingMonkey
