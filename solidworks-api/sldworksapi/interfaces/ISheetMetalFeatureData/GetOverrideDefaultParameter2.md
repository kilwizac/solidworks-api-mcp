---
type: method
interface: ISheetMetalFeatureData
member: GetOverrideDefaultParameter2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features]
---

# ISheetMetalFeatureData.GetOverrideDefaultParameter2

Gets whether the specified default parameter is overridden in this sheet metal feature in a multibody sheet metal part.

## Signature

```csharp
System.Int32 GetOverrideDefaultParameter2(System.Int32 Parameter, out System.Boolean OverrideDefaultParameter)
```

## Parameters

- `Parameter` (System.Int32): Default parameter as defined in swSheetMetalOverrideDefaultParameters_e
- `OverrideDefaultParameter` (System.Boolean): True if Parameter is overridden, false if not

## Return Value

Result code as defined in swSheetMetalModifierError_e

## Remarks

This property is only valid for multibody sheet metal parts created in SOLIDWORKS 2013 and later.

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Set Override Option for Auto Relief Default Parameters (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Override_Option_for_Auto_Relief_Default_Parameters_Example_CSharp.htm)
- [Set Override Option for Auto Relief Default Parameters (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Override_Option_for_Auto_Relief_Default_Parameters_Example_VBNET.htm)
- [Set Override Option for Auto Relief Default Parameters (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Override_Option_for_Auto_Relief_Default_Parameters_Example_VB.htm)

## See Also

- `ISheetMetalFeatureData.SetOverrideDefaultParameter2`
