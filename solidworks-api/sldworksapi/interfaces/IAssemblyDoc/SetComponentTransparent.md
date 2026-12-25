---
type: method
interface: IAssemblyDoc
member: SetComponentTransparent
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.SetComponentTransparent

Enables or disables transparency on the selected components.

## Signature

```csharp
System.Boolean SetComponentTransparent(System.Boolean State)
```

## Parameters

- `State` (System.Boolean): True to set the components transparent, false to not

## Return Value

True if components are transparent, false if not

## Remarks

If you set the transparent state to True, then the components are automatically assigned a transparency value of 75%.

If you want transparency (and other optical properties) set to specific values, then use the IComponent2::GetMaterialPropertyValues2 and ISetMaterialPropertyValues2 MethodSetMaterialPropertyValues2 MethodIComponent2::SetMaterialPropertyValues2.

To set other component transparencies, set these user preferences: swEdgesInContextEditTransparencyType and swEdgesInContextEditTransparency. You should set these preferences before editing the part to see their effect while editing the part.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15

## Examples

- [Set Components Transparent (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Components_Transparent_Example_VB.htm)
