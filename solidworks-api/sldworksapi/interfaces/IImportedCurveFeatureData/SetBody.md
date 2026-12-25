---
type: method
interface: IImportedCurveFeatureData
member: SetBody
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, file-io, geometry]
---

# IImportedCurveFeatureData.SetBody

Modifies the wire body for this imported curve feature.

## Signature

```csharp
void SetBody(Body2 DispBody)
```

## Parameters

- `DispBody` (Body2): Wire body

## Remarks

Wire bodies contain wires, loops, coedges, edges, and vertices. Wires typically represent profiles, construction lines, and center lines of swept shapes. Wires can also represent wire frames that, when surfaced, form shells.

The following methods create wire bodies:
- IEdge::CreateWireBody
- ICurve::CreateWireBody
- IModeler::CreateWireBody

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
