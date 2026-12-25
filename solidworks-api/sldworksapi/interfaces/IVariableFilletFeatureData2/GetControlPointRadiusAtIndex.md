---
type: method
interface: IVariableFilletFeatureData2
member: GetControlPointRadiusAtIndex
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IVariableFilletFeatureData2.GetControlPointRadiusAtIndex

Gets the radius at the specified control point.

## Signature

```csharp
System.Double GetControlPointRadiusAtIndex(System.Int32 Index, out System.Double Location, out Edge PEdge)
```

## Parameters

- `Index` (System.Int32): Zero-based index of the control point
- `Location` (System.Double): Location of the control point
- `PEdge` (Edge): Edge

## Return Value

Value of the radius at the specified control point for the symmetric fillet; value of the Distance 1 radius at the specified control point for the asymmetric fillet (see Remarks)

## Remarks

Call IVariableFilletFeatureData2::GetControlPointsCount before calling this method.

Call IVariableFilletFeatureData2::GetControlPointDistanceAtIndex to get the Distance 2 radius for the control point of the asymmetric fillet.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IVariableFilletFeatureData2.SetControlPointRadiusAtIndex`
- `IVariableFilletFeatureData2.GetControlPointConicRhoOrRadiusAtIndex`
