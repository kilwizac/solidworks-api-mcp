---
type: method
interface: ISimpleFilletFeatureData2
member: GetDistance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.GetDistance

Gets the Distance 2 radius at the specified item of this asymmetric fillet/chamfer.

## Signature

```csharp
System.Double GetDistance(System.Object PFilletItem)
```

## Parameters

- `PFilletItem` (System.Object): Item at which to get the Distance 2radius

## Return Value

Distance 2 radius at PFilletItem for this asymmetric fillet/chamfer

## Remarks

Call ISimpleFilletFeatureData2::GetRadius to get the Distance 1 radius at PFilletItem for this asymmetric fillet/chamfer.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ISimpleFilletFeatureData2.SetDistance`
- `ISimpleFilletFeatureData2.AsymmetricFillet`
