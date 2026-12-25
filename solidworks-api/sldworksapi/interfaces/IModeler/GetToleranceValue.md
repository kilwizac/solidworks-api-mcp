---
type: method
interface: IModeler
member: GetToleranceValue
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2000 SP3
categories: [documents]
---

# IModeler.GetToleranceValue

Gets the current tolerance value of the given tolerance ID.

## Signature

```csharp
System.Double GetToleranceValue(System.Int32 ToleranceID)
```

## Parameters

- `ToleranceID` (System.Int32): Type of tolerance that you want to obtain as defined by swTolerances_e

## Return Value

Tolerance value for the specified ToleranceID

## Availability

SOLIDWORKS 2000 SP03, Revision Number 8.3

## Examples

- [Get Length of Spline or Elliptical Edge (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Length_of_Spline_or_Elliptical_Edge_Example_VB.htm)
- [Get Parameters and Spline Points for Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parameters_and_Spline_Points_for_Curve_Example_VB.htm)
- [Get Tolerance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Tolerance_Example_VB.htm)

## See Also

- `IModeler.UnsetTolerances`
- `IModeler.SetToleranceValue`
