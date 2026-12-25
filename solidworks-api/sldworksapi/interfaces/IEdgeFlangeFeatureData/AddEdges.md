---
type: method
interface: IEdgeFlangeFeatureData
member: AddEdges
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2012 SP2
categories: [features, geometry]
---

# IEdgeFlangeFeatureData.AddEdges

Adds edges to this edge flange.

## Signature

```csharp
System.Int32 AddEdges(System.Object EdgeArray, System.Object SketchArray)
```

## Parameters

- `EdgeArray` (System.Object): Array of edges associated with SketchArray
- `SketchArray` (System.Object): Array of sketches associated with EdgeArray

## Return Value

Error code as defined by swEdgeFlangeError_e

## Remarks

Before calling this method, call IModelDoc2::InsertSketchForEdgeFlange to associate the sketches with the edges.

## Availability

SOLIDWORKS 2012 SP2 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

## See Also

- `IEdgeFlangeFeatureData.Edges`
- `IEdgeFlangeFeatureData.RemoveEdges`
- `IEdgeFlangeFeatureData.IGetEdges`
- `IEdgeFlangeFeatureData.ISetEdges`
