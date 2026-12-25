---
type: method
interface: IWeldmentBeadFeatureData
member: GetVirtualEdgesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, geometry]
---

# IWeldmentBeadFeatureData.GetVirtualEdgesCount

Gets the number of edges to which the weld bead is applied.

## Signature

```csharp
System.Int32 GetVirtualEdgesCount(System.Boolean FromFeature, System.Int32 Side)
```

## Parameters

- `FromFeature` (System.Boolean): True gets the virtual edges used by the feature, false gets all of the virtual edges
- `Side` (System.Int32): Side as defined in swWeldBeadSide_e

## Return Value

Number of edges

## Remarks

Call this method before calling IWeldmentBeadFeatureData::GetVirtualEdges.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWeldmentBeadFeatureData.GetVirtualEdges`
- `IWeldmentBeadFeatureData.ISetVirtualEdges`
- `IWeldmentBeadFeatureData.SetVirtualEdges`
- `IWeldmentBeadFeatureData.ISetFaces`
- `IWeldmentBeadFeatureData.SetFaces`
