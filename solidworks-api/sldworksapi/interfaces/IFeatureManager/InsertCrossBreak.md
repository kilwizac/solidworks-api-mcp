---
type: method
interface: IFeatureManager
member: InsertCrossBreak
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [features]
---

# IFeatureManager.InsertCrossBreak

Inserts a cross break feature on the selected face in a sheet metal part.

## Signature

```csharp
Feature InsertCrossBreak(System.Double Angle, System.Double Radius)
```

## Parameters

- `Angle` (System.Double): Break angle
- `Radius` (System.Double): Break radius

## Return Value

Cross break feature

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Cross Break Feature Data in Sheet Metal Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Cross_Break_Feature_Data_in_Sheet_Metal_Part_Example_CSharp.htm)
- [Get Cross Break Feature Data in Sheet Metal Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Cross_Break_Feature_Data_in_Sheet_Metal_Part_Example_VBNET.htm)
- [Get Cross Break Feature Data in Sheet Metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Cross_Break_Feature_Data_in_Sheet_Metal_Part_Example_VB.htm)

## See Also

- `ICrossBreakFeatureData`
