---
type: method
interface: ICustomPropertyManager
member: IsCustomPropertyEditable
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [documents]
---

# ICustomPropertyManager.IsCustomPropertyEditable

Gets whether the specified custom property is editable in the specified configuration.

## Signature

```csharp
System.Boolean IsCustomPropertyEditable(System.String PropertyName, System.String ConfigurationName)
```

## Parameters

- `PropertyName` (System.String): Custom property name
- `ConfigurationName` (System.String): Configuration name

## Return Value

True if the custom property is editable, false if not

## Remarks

Use ICustomPropertyManager::GetNames to populate PropertyName.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Get Custom Properties for Configuration (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_VB.htm)
- [Get Custom Properties for Configuration (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_VBNET.htm)
- [Get Custom Properties for Configuration (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Custom_Properties_for_Configuration_Example_CSharp.htm)
