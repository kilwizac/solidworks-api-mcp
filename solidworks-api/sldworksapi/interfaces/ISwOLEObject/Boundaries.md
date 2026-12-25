---
type: property
interface: ISwOLEObject
member: Boundaries
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
readonly: false
---

# ISwOLEObject.Boundaries

Gets or sets the boundaries for this OLE object.

## Signature

```csharp
System.Object Boundaries {get; set;}
```

## Return Value

Array of these coordinates:
- Drawings: sheet coordinates
- Parts or assemblies: screen pixel coordinates

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ISwOLEObject.IGetBoundaries`
- `ISwOLEObject.ISetBoundaries`
