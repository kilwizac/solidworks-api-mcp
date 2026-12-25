---
type: method
interface: IWeldmentBeadFeatureData
member: SetVirtualEdges
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, geometry]
---

# IWeldmentBeadFeatureData.SetVirtualEdges

Sets the edges to which to apply this weld bead.

## Signature

```csharp
void SetVirtualEdges(System.Int32 Side, System.Object EdgesIn)
```

## Parameters

- `Side` (System.Int32): Side as defined in swWeldBeadSide_e
- `EdgesIn` (System.Object): Array of edges to which to apply this weld bead

## Remarks

After using IWeldmentBeadFeatureData::SetFaces, use IWeldmentBeadFeatureData::GetVirtualEdges to get the new intersections. Then use IWeldmentBeadFeatureData::SetVirtualEdges to specify the edges to which you want the weld bead applied. By default, IWeldmentBeadFeatureData::SetFaces creates the bead on all virtual edges. IWeldmentBeadFeatureData::SetVirtualEdges lets you exclude any of these edges.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWeldmentBeadFeatureData.ISetVirtualEdges`
- `IWeldmentBeadFeatureData.ISetFaces`
- `IWeldmentBeadFeatureData.IGetVirtualEdges`
- `IWeldmentBeadFeatureData.GetVirtualEdgesCount`
- `IWeldmentBeadFeatureData.GetVirtualEdges`
