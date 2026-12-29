/** Cash drawer that slides open towards the viewer. */
export function Drawer({ open }: { open: boolean }) {
  return (
    <div className={`drawer${open ? ' open' : ''}`} aria-hidden="true">
      <div className="drawer-top" />
      <div className="drawer-tray">
        <div className="notes">
          {['n1', 'n2', 'n3', 'n4'].map((note) => (
            <i key={note} className={note} />
          ))}
        </div>
        <div className="coins">
          {Array.from({ length: 5 }, (_, i) => (
            <i key={i}>
              <b />
              <b />
            </i>
          ))}
        </div>
      </div>
      <div className="drawer-front">
        <i />
      </div>
    </div>
  )
}
