---
type: method
interface: IEdge
member: CreateWireBody
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents, geometry]
---

# IEdge.CreateWireBody

Creates a wire body from this edge.

## Signature

```csharp
Body2 CreateWireBody()
```

## Return Value

Pointer to the newly created IBody2 object

## Remarks

Wire bodies contain wires, loops, coedges, edges, and vertices. Wires typically represent profiles, construction lines, and center lines of swept shapes. Wires can also represent wire frames that, when surfaced, form shells.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ICurve.CreateWireBody`
- `IImportedCurveFeatureData.SetBody`
- `IModeler.CreateWireBody`
