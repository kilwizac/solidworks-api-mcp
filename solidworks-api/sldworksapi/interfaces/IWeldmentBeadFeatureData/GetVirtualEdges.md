---
type: method
interface: IWeldmentBeadFeatureData
member: GetVirtualEdges
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, geometry]
---

# IWeldmentBeadFeatureData.GetVirtualEdges

Gets the edges to which the weld bead is applied.

## Signature

```csharp
System.Object GetVirtualEdges(System.Boolean FromFeature, System.Int32 Side)
```

## Parameters

- `FromFeature` (System.Boolean): True gets the virtual edges used by the feature, false gets all of the virtual edges
- `Side` (System.Int32): Side as defined in swWeldBeadSide_e

## Return Value

Array of the edges

## Remarks

Do not perform any operations on the returned edges as they are only temporary to help you decide which edges to keep for this weld bead.

After using IWeldmentBeadFeatureData::SetFaces, use IWeldmentBeadFeatureData::GetVirtualEdges to get the new intersections. Then use IWeldmentBeadFeatureData::SetVirtualEdges to specify the edges to which you want the weld bead applied. By default, IWeldmentBeadFeatureData::SetFaces creates the bead on all virtual edges; IWeldmentBeadFeatureData::SetVirtualEdges lets you exclude any of these edges.

## Availability

SOLIDWORKS 2006 SP0 and later

## Examples

- [IWeldmentBeadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldmentBeadFeatureData.html)

## See Also

- `IWeldmentBeadFeatureData.GetVirtualEdgesCount`
- `IWeldmentBeadFeatureData.IGetVirtualEdges`
- `IWeldmentBeadFeatureData.ISetVirtualEdges`
- `IWeldmentBeadFeatureData.ISetFaces`
