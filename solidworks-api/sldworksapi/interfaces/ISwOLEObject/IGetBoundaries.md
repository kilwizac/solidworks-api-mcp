---
type: method
interface: ISwOLEObject
member: IGetBoundaries
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# ISwOLEObject.IGetBoundaries

Gets the boundaries for this OLE object.

## Signature

```csharp
void IGetBoundaries(out System.Double Boundary)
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

- `ISwOLEObject.ISetBoundaries`
- `ISwOLEObject.Boundaries`
