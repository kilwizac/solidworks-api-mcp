---
type: method
interface: ISwManipulatorHandler2
member: OnUpdateDrag
returns: void
docset: swpublished
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# ISwManipulatorHandler2.OnUpdateDrag

Called when the pointer moves while the left-mouse or right-mouse button is held down.

## Signature

```csharp
void OnUpdateDrag(System.Object pManipulator, System.Int32 handleIndex, System.Object newPosMathPt)
```

## Parameters

- `pManipulator` (System.Object): IManipulator object
- `handleIndex` (System.Int32):

  | If the manipulator is a... | Then use... |
  |---|---|
  | Drag arrow | swDragArrowManipulatorOptions_e |
  | Triad | swTriadManipulatorControlPoints_e |
- `newPosMathPt` (System.Object): Math point indicating the pointer's new position

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [ISwManipulatorHandler2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.swpublished~SolidWorks.Interop.swpublished.ISwManipulatorHandler2.html)
