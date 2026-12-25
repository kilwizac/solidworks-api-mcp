---
type: method
interface: ISwManipulatorHandler2
member: OnEndNoDrag
returns: void
docset: swpublished
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# ISwManipulatorHandler2.OnEndNoDrag

Called when a user releases a mouse button and has not dragged the pointer.

## Signature

```csharp
void OnEndNoDrag(System.Object pManipulator, System.Int32 handleIndex)
```

## Parameters

- `pManipulator` (System.Object): IManipulator object
- `handleIndex` (System.Int32):

  | If the manipulator is a... | Then use... |
  |---|---|
  | Drag arrow | swDragArrowManipulatorOptions_e |
  | Triad | swTriadManipulatorControlPoints_e |

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

See the ISwManipulatorHandler2 examples.

## See Also

- `ISwManipulatorHandler2.OnEndDrag`
