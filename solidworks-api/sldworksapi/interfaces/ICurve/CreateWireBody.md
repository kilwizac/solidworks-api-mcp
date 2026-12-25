---
type: method
interface: ICurve
member: CreateWireBody
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents, geometry]
---

# ICurve.CreateWireBody

Creates a wire body from this curve.

## Signature

```csharp
Body2 CreateWireBody()
```

## Return Value

Pointer to the newly body

## Remarks

Wire bodies contain wires, loops, coedges, edges, and vertices. Wires typically represent profiles, construction lines, and center lines of swept shapes. Wires can also represent wire frames that, when surfaced, form shells.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IEdge.CreateWireBody`
- `IImportedCurveFeatureData.SetBody`
- `IModeler.CreateWireBody`
- `IModeler.ICreateWireBody`
