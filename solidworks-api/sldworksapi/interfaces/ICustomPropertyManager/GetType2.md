---
type: method
interface: ICustomPropertyManager
member: GetType2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# ICustomPropertyManager.GetType2

Gets the type of the specified custom property for a configuration or model document.

## Signature

```csharp
System.Int32 GetType2(System.String FieldName)
```

## Parameters

- `FieldName` (System.String): Name of the custom property whose type to get

## Return Value

Type of custom property as defined in swCustomInfoType_e

## Remarks

This method is not currently implemented for features.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Custom Properties for Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_VB.htm)
- [Get Custom Properties for Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_VBNET.htm)
- [Get Custom Properties for Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_CSharp.htm)

## See Also

- `ICustomPropertyManager.GetNames`
- `ICustomPropertyManager.Get5`
