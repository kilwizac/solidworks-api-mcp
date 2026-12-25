---
type: method
interface: IWeldmentBeadFeatureData
member: IGetVirtualEdges
returns: Edge
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, geometry]
---

# IWeldmentBeadFeatureData.IGetVirtualEdges

Gets the edges to which the weld bead is applied.

## Signature

```csharp
Edge IGetVirtualEdges(System.Boolean FromFeature, System.Int32 Side, System.Int32 Count)
```

## Parameters

- `FromFeature` (System.Boolean): True gets the virtual edges used by the feature, false gets all of the virtual edges
- `Side` (System.Int32): Side as defined in swWeldBeadSide_e
- `Count` (System.Int32): Number of edges to which weld bead applied

## Return Value

- in-process, unmanaged C++: Pointer to an array of edges

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Do not perform any operations on the returned edges as they are only temporary to help you decide which edges to keep for this weld bead.

Call IWeldmentBeadFeatureData::GetVirutalEdgesCount to get the number of edges.

After using IWeldmentBeadFeatureData::ISetFaces, use IWeldmentBeadFeatureData::IGetVirtualEdges to get the new intersections. Then use IWeldmentBeadFeatureData::ISetVirtualEdges to specify the edges to which you want the weld bead applied. By default, IWeldmentBeadFeatureData::ISetFaces creates the bead on all virtual edges; IWeldmentBeadFeatureData::ISetVirtualEdges lets you exclude any of these edges.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWeldmentBeadFeatureData.GetVirtualEdges`
- `IWeldmentBeadFeatureData.SetFaces`
- `IWeldmentBeadFeatureData.SetVirtualEdges`
