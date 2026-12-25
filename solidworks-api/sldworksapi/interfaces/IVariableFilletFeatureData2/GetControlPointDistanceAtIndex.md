---
type: method
interface: IVariableFilletFeatureData2
member: GetControlPointDistanceAtIndex
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IVariableFilletFeatureData2.GetControlPointDistanceAtIndex

Gets the Distance 2 radius at the specified control point for the asymmetric fillet.

## Signature

```csharp
System.Double GetControlPointDistanceAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Zero-based index of control point for which to get the radius

## Return Value

Value of the Distance 2 radius at the specified control point for the asymmetric fillet

## Remarks

Call IVariableFilletFeatureData2::GetControlPointRadiusAtIndex to get the Distance 1 radius of the control point for this asymmetric fillet.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IVariableFilletFeatureData2.SetControlPointDistanceAtIndex`
