---
type: method
interface: IModeler
member: ICreateWireBody
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents, geometry]
---

# IModeler.ICreateWireBody

Creates a wire body from the input entities, which can be edges or curves.

## Signature

```csharp
Body2 ICreateWireBody(System.Int32 Count, ref System.Object EntArr, System.Int32 Option)
```

## Parameters

- `Count` (System.Int32): Number of input entities (curves or edges)
- `EntArr` (System.Object): Array of input entities (curves or edges)
- `Option` (System.Int32): Option as defined in swCreateWireBodyOptions_e (see Remarks)

## Remarks

Wire bodies contain wires, loops, coedges, edges, and vertices. Wires typically represent profiles, construction lines, and center lines of swept shapes. Wires can also represent wire frames that, when surfaced, from shells.

The swCreateWireBodyMergeCurves option only works for curves with position and tangent continuity.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IModeler.CreateWireBody`
- `ICurve.CreateWireBody`
- `IEdge.CreateWireBody`
- `IImportedCurveFeatureData.SetBody`
- `ISketchSegment.CreateWireBody`
- `IModeler.CreateBodiesFromSheets2`
- `IModeler.CreateBodyFromBox`
- `IModeler.CreateBodyFromCone`
- `IModeler.CreateBodyFromCyl`
- `IModeler.CreateBodyFromFaces2`
- `IModeler.CreateBrepBody3`
- `IModeler.CreateExtrudedBody`
- `IModeler.CreateSweptBody`
- `IModeler.ICreateBodiesFromSheets2`
- `IModeler.ICreateBodyFromBox2`
- `IModeler.ICreateBodyFromCone2`
- `IModeler.ICreateBodyFromCyl2`
- `IModeler.ICreateBodyFromFaces3`
- `IModeler.ICreateBrepBody3`
