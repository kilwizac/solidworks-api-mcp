---
type: method
interface: ICustomPropertyManager
member: Set2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [documents]
---

# ICustomPropertyManager.Set2

Sets the value for the specified custom property.

## Signature

```csharp
System.Int32 Set2(System.String FieldName, System.String FieldValue)
```

## Parameters

- `FieldName` (System.String): Name of the existing custom property
- `FieldValue` (System.String): Value for the existing custom property

## Return Value

Result code as defined in swCustomInfoSetResult_e

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Get Custom Properties for Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_VB.htm)
- [Get Custom Properties for Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_VBNET.htm)
- [Get Custom Properties for Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_CSharp.htm)

## See Also

- `ICustomPropertyManager.Get5`
- `ICustomPropertyManager.GetAll2`
- `ICustomPropertyManager.Add3`
