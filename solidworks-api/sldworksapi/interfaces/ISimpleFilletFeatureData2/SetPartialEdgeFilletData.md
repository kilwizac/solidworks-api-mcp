---
type: method
interface: ISimpleFilletFeatureData2
member: SetPartialEdgeFilletData
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, geometry]
---

# ISimpleFilletFeatureData2.SetPartialEdgeFilletData

Sets the partial edge fillet data for the specified edge.

## Signature

```csharp
System.Boolean SetPartialEdgeFilletData(System.Object FilletItem, System.Object PartialEdgeFilletData)
```

## Parameters

- `FilletItem` (System.Object): IEdge
- `PartialEdgeFilletData` (System.Object): IPartialEdgeFilletData; null to remove existing partial edge fillet data from FilletItem

## Return Value

True if partial edge fillet data successfully set, false if not

## Remarks

This method is valid only if ISimpleFilletFeatureData2::EnablePartialEdgeParameters is true.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `ISimpleFilletFeatureData2.GetPartialEdgeFilletData`
