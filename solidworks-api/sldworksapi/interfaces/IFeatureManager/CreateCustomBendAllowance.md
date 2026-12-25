---
type: method
interface: IFeatureManager
member: CreateCustomBendAllowance
returns: CustomBendAllowance
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IFeatureManager.CreateCustomBendAllowance

Creates a custom bend allowance to use when creating a sheet metal feature.

## Signature

```csharp
CustomBendAllowance CreateCustomBendAllowance()
```

## Return Value

Pointer to the ICustomBendAllowance object

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Insert Sheet Metal Hem (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sheet_Metal_Hem_Example_VB.htm)
- [Insert Sheet Metal Hem (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sheet_Metal_Hem_Example_VBNET.htm)
- [Insert Sheet Metal Hem (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sheet_Metal_Hem_Example_CSharp.htm)

## See Also

- `IBendsFeatureData.SetCustomBendAllowance`
- `IEdgeFlangeFeatureData.SetCustomBendAllowance`
- `IFeatureManager.InsertSheetMetalBaseFlange`
- `IHemFeatureData.SetCustomBendAllowance`
- `IJogFeatureData.SetCustomBendAllowance`
- `IMiterFlangeFeatureData.SetCustomBendAllowance`
- `IOneBendFeatureData.SetCustomBendAllowance`
- `ISheetMetalFeatureData.SetCustomBendAllowance`
- `ISketchedBendFeatureData.SetCustomBendAllowance`
- `IFeatureManager.InsertSheetMetalHem2`
