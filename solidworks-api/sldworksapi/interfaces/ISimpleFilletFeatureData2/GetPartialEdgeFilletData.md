---
type: method
interface: ISimpleFilletFeatureData2
member: GetPartialEdgeFilletData
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, geometry, parts]
---

# ISimpleFilletFeatureData2.GetPartialEdgeFilletData

Gets the partial edge fillet data for the specified edge.

## Signature

```csharp
System.Object GetPartialEdgeFilletData(System.Object FilletItem)
```

## Parameters

- `FilletItem` (System.Object): IEdge

## Return Value

IPartialEdgeFilletData; null if FilletItem is not an edge

## Remarks

This method is valid only if ISimpleFilletFeatureData2::EnablePartialEdgeParameters is true.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IPartialEdgeFilletData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPartialEdgeFilletData.html)

## See Also

- `ISimpleFilletFeatureData2.SetPartialEdgeFilletData`
