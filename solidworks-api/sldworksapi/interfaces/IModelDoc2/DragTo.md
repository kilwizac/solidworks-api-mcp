---
type: method
interface: IModelDoc2
member: DragTo
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.DragTo

Drags the specified end point.

## Signature

```csharp
void DragTo(System.Int32 Flags, System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `Flags` (System.Int32):

  Mouse-event flags as defined by the operating system. They can be combined to indicate the selection state. For example:
  - Left-mouse button is pressed: 0x0001
  - Right-mouse button is pressed: 0x0002
  - Shift key is pressed: 0x0004
  - Ctrl key is pressed: 0x0008
  - Middle-mouse button is pressed: 0x0010
- `X` (System.Double): X coordinate of end point
- `Y` (System.Double): Y coordinate of end point
- `Z` (System.Double): Z coordinate of end point

## Remarks

This method is only valid for assemblies.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
