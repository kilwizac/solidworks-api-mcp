---
type: method
interface: IModelDoc2
member: LBDownAt
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.LBDownAt

Generates a left mouse button press (down) event.

## Signature

```csharp
void LBDownAt(System.Int32 Flags, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `Flags` (System.Int32):

  Any combination of:
  - MK_CONTROL
  - MK_LBUTTON
  - MK_MBUTTON
  - MK_RBUTTON
  - MK_SHIFT
- `X` (System.Double): X coordinate of position of cursor
- `Y` (System.Double): Y coordinate of position of cursor
- `Z` (System.Double): Z coordinate of position of cursor

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.LBUpAt`
- `IModelDoc2.DragTo`
- `IMouse`
