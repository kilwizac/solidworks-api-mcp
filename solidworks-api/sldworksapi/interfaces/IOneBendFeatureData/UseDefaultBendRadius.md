---
type: property
interface: IOneBendFeatureData
member: UseDefaultBendRadius
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP1
categories: [features]
readonly: false
---

# IOneBendFeatureData.UseDefaultBendRadius

Gets or sets whether to use the default bend radius of this bend.

## Signature

```csharp
System.Boolean UseDefaultBendRadius {get; set;}
```

## Return Value

True to use the default bend radius, false to not

## Availability

SOLIDWORKS 2001 SP1, Revision Number 9.1

## Examples

- [Get All Sheet Metal Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Sheet_Metal_Feature_Data_Example_VB.htm)
- [Get All Sheet Metal Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Sheet_Metal_Feature_Data_Example_VBNET.htm)
- [Get All Sheet Metal Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Sheet_Metal_Feature_Data_Example_CSharp.htm)

## See Also

- `IOneBendFeatureData.BendRadius`
- `IOneBendFeatureData.GetCustomBendAllowance`
- `IOneBendFeatureData.SetCustomBendAllowance`
- `IOneBendFeatureData.BendAngle`
- `IOneBendFeatureData.BendDown`
- `IOneBendFeatureData.BendOrder`
- `IOneBendFeatureData.UseDefaultBendAllowance`
