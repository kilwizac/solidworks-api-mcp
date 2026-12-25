---
type: method
interface: ISwOLEObject
member: ISetBoundaries
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# ISwOLEObject.ISetBoundaries

Sets the boundaries of this OLE object.

## Signature

```csharp
void ISetBoundaries(ref System.Double Boundary)
```

## Parameters

- `Boundary` (System.Double):

  - in-process, unmanaged C++: Pointer to an array of doubles of these coordinates:
    - Drawings: sheet coordinates
    - Parts or assemblies: screen pixel coordinates
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ISwOLEObject.IGetBoundaries`
- `ISwOLEObject.Boundaries`
