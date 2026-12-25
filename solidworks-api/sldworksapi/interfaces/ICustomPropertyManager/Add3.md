---
type: method
interface: ICustomPropertyManager
member: Add3
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [documents]
---

# ICustomPropertyManager.Add3

Adds a custom property to a configuration or model document.

## Signature

```csharp
System.Int32 Add3(System.String FieldName, System.Int32 FieldType, System.String FieldValue, System.Int32 OverwriteExisting)
```

## Parameters

- `FieldName` (System.String): Name of custom property
- `FieldType` (System.Int32): Type of custom property as defined in swCustomInfoType_e
- `FieldValue` (System.String): Value of custom property
- `OverwriteExisting` (System.Int32): Overwrite option as defined in swCustomPropertyAddOption_e

## Return Value

Result code as defined in swCustomInfoAddResult_e

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Get Custom Properties for Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_VB.htm)
- [Get Custom Properties for Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_VBNET.htm)
- [Get Custom Properties for Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_CSharp.htm)

## See Also

- `ICustomPropertyManager.Delete2`
- `ICustomPropertyManager.Set2`
