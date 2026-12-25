---
type: property
interface: IDocumentSpecification
member: LightWeight
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# IDocumentSpecification.LightWeight

Gets or sets whether to open an assembly or drawing document with lightweight parts.

## Signature

```csharp
System.Boolean LightWeight {get; set;}
```

## Return Value

True to open the assembly or drawing document with lightweight parts, false to not

## Remarks

IDocumentSpecification::UseLightWeightDefault must be false for this property to have an effect.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get Whether Components Are Loaded (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_CSharp.htm)
- [Get Whether Components Are Loaded (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_VBNET.htm)
- [Get Whether Components Are Loaded (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Whether_Components_Are_Loaded_Example_VB.htm)
- [Open Assembly Document (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_Document_Example_CSharp.htm)
- [Open Assembly Document (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_Document_Example_VBNET.htm)
- [Open Assembly Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_Document_Example_VB.htm)
