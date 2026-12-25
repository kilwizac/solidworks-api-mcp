---
type: method
interface: ICustomPropertyManager
member: Delete2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [documents]
---

# ICustomPropertyManager.Delete2

Deletes the specified custom property.

## Signature

```csharp
System.Int32 Delete2(System.String FieldName)
```

## Parameters

- `FieldName` (System.String): Name of the custom property to delete

## Return Value

Result code as defined in swCustomInfoDeleteResult_e

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Get Custom Properties for Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_VB.htm)
- [Get Custom Properties for Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_VBNET.htm)
- [Get Custom Properties for Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_CSharp.htm)

## See Also

- `ICustomPropertyManager.Add3`
