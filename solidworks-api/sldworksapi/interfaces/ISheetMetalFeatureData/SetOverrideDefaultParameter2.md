---
type: method
interface: ISheetMetalFeatureData
member: SetOverrideDefaultParameter2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
---

# ISheetMetalFeatureData.SetOverrideDefaultParameter2

Sets whether to override the specified default parameter in this sheet metal feature in a multibody sheet metal part.

## Signature

```csharp
System.Int32 SetOverrideDefaultParameter2(System.Int32 Parameter, System.Boolean OverrideDefaultParameter)
```

## Parameters

- `Parameter` (System.Int32): Default parameter as defined in swSheetMetalOverrideDefaultParameters_e
- `OverrideDefaultParameter` (System.Boolean): True to override Parameter, false to not

## Return Value

Result code as defined in swSheetMetalModifierError_e

## Remarks

This property is only valid for multibody sheet metal parts created in SOLIDWORKS 2013 and later.

## Availability

SOLIDWORKS 2017 SP0 and later

## Examples

- [IBaseFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBaseFlangeFeatureData.html)
- [Set Override Option for Auto Relief Default Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Override_Option_for_Auto_Relief_Default_Parameters_Example_CSharp.htm)
- [Set Override Option for Auto Relief Default Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Override_Option_for_Auto_Relief_Default_Parameters_Example_VBNET.htm)
- [Set Override Option for Auto Relief Default Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Override_Option_for_Auto_Relief_Default_Parameters_Example_VB.htm)

## See Also

- `ISheetMetalFeatureData.GetOverrideDefaultParameter2`
- `IBaseFlangeFeatureData.Initialize`
