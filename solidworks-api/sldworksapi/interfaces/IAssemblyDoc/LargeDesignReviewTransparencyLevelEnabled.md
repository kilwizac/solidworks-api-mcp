---
type: property
interface: IAssemblyDoc
member: LargeDesignReviewTransparencyLevelEnabled
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [assemblies, core, ui]
readonly: false
---

# IAssemblyDoc.LargeDesignReviewTransparencyLevelEnabled

Gets or sets whether transparency levels are activated for unmodified components in the graphics area for this assembly opened in Large Design Review mode.

## Signature

```csharp
System.Boolean LargeDesignReviewTransparencyLevelEnabled {get; set;}
```

## Return Value

True if transparency levels are activated, false if not

## Remarks

This property is valid only when the assembly is opened in Large Design Review mode, and one or more of its components have been modified. If this property is enabled, modified components are opaque, and unmodified components are transparent.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Set Transparency of Components in Large Design Review (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Transparency_of_Components_LDR_Mode_Example_CSharp.htm)
- [Set Transparency of Components in Large Design Review (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Transparency_of_Components_LDR_Mode_Example_VBNET.htm)
- [Set Transparency of Components in Large Design Review (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Transparency_of_Components_LDR_Mode_Example_VB.htm)

## See Also

- `IAssemblyDoc.LargeDesignReviewTransparencyLevel`
- `IAssemblyDoc.LargeDesignReviewTransparencyLevelDynamic`
