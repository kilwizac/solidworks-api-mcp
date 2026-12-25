---
type: method
interface: IVariableFilletFeatureData2
member: SetControlPointDistanceAtIndex
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IVariableFilletFeatureData2.SetControlPointDistanceAtIndex

Sets the Distance 2 radius at the specified control point for the asymmetric fillet.

## Signature

```csharp
void SetControlPointDistanceAtIndex(System.Int32 Index, System.Double Dist2)
```

## Parameters

- `Index` (System.Int32): Zero-based index of control point whose radius to set
- `Dist2` (System.Double): Distance 2 radius for the control point of this asymmetric fillet

## Remarks

Call IVariableFilletFeatureData2::SetControlPointRadiusAtIndex to set the Distance 1 radius for the control point of this asymmetric fillet.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `IVariableFilletFeatureData2.GetControlPointDistanceAtIndex`
