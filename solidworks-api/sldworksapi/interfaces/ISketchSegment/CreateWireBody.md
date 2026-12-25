---
type: method
interface: ISketchSegment
member: CreateWireBody
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [geometry, sketches]
---

# ISketchSegment.CreateWireBody

Creates a wire body using the selected sketch segment.

## Signature

```csharp
Body2 CreateWireBody()
```

## Return Value

Body2

## Remarks

Wire bodies contain wires, loops, coedges, edges, and vertices. Wires typically represent profiles, construction lines, and center lines of swept shapes. Wires can also represent wire frames that, when surfaced, form shells.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
