---
type: method
interface: IModelDocExtension
member: AddSymmetricDimension
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, dimensions, ui]
---

# IModelDocExtension.AddSymmetricDimension

Creates a full symmetrical angular dimension at the specified location for the selected entities.

## Signature

```csharp
System.Object AddSymmetricDimension(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): X coordinate of the symmetrical angular dimension
- `Y` (System.Double): Y coordinate of the symmetrical angular dimension
- `Z` (System.Double): Z coordinate of the symmetrical angular dimension

## Return Value

Symmetrical angular dimension

## Remarks

This type of dimensioning is helpful when you create a sketch for revolved geometry that requires a full angular dimension.

Before calling this method, you might want to call ISldWorks::SetUserPreferenceToggle with swUserPreferenceToggle_e.swInputDimValOnCreate to suppress the dialog box that allows the user to enter the dimension value.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Create Full Symmetrical Angular Dimension (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Full_Symmetrical_Angular_Dimension_Example_CSharp.htm)
- [Create Full Symmetrical Angular Dimension (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Full_Symmetrical_Angular_Dimension_Example_VBNET.htm)
- [Create Full Symmetrical Angular Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Full_Symmetrical_Angular_Dimension_Example_VB.htm)

## See Also

- `IModelDocExtension.AddDimension`
- `IModelDoc2.AddDiameterDimension2`
- `IModelDoc2.IAddDiameterDimension2`
- `IModelDoc2.AddHorizontalDimension2`
- `IModelDoc2.IAddHorizontalDimension2`
- `IModelDoc2.AddRadialDimension2`
- `IModelDoc2.IAddRadialDimension2`
- `IModelDoc2.AddVerticalDimension2`
- `IModelDoc2.IAddVerticalDimension2`
- `IModelDocExtension.AddSpecificDimension`
