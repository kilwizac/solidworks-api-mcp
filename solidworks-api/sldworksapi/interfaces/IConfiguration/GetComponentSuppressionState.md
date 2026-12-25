---
type: method
interface: IConfiguration
member: GetComponentSuppressionState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IConfiguration.GetComponentSuppressionState

Gets the suppression state of the specified component in this configuration.

## Signature

```csharp
System.Boolean GetComponentSuppressionState(System.String CompName)
```

## Parameters

- `CompName` (System.String): Component name

## Return Value

True if the configuration is suppressed, false if not

## Remarks

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## Examples

- [Get Whether Components Are Loaded (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_CSharp.htm)
- [Get Whether Components Are Laoded (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_VBNET.htm)
- [Get Whether Components Are Loaded (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_VB.htm)
